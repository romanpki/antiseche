// L'Antisèche · fonction intermédiaire « mode famille » (Cloudflare Worker)
//
// Reçoit les requêtes du site avec un code famille, vérifie le code,
// puis appelle l'API Anthropic avec la clé gardée côté serveur.
// La clé n'est jamais envoyée au navigateur.
//
// Variables à définir dans Cloudflare (Settings > Variables and Secrets) :
//   ANTHROPIC_API_KEY  (secret)  clé dédiée, avec plafond de dépense
//   FAMILY_CODE        (secret)  code saisi sur les iPad des enfants
//   ALLOWED_ORIGIN     (texte)   ex. https://romanpki.github.io
// Liaison facultative (Bindings) :
//   LESSONS            (KV)      leçons créées depuis une photo + compteurs de quotas.
//                                Sans elle, le relais marche sans quotas et les routes
//                                /lessons répondent 501.
//
// Routes :
//   POST /                 relais vers l'API Anthropic (code famille)
//   GET  /lessons          liste des leçons de la famille (code famille)
//   POST /lessons          enregistre une leçon (code famille)
//   DELETE /lessons/<id>   supprime une leçon (code famille)
//   GET  /version          version du Worker (sans code)
//
// Limites de KV : les écritures sont « à cohérence éventuelle » (une valeur écrite
// peut mettre jusqu'à une minute à être vue partout) et une même clé ne peut être
// écrite qu'une fois par seconde. Les compteurs ci-dessous (lecture puis écriture,
// sans transaction) sont donc approximatifs : deux appels simultanés peuvent compter
// pour un, et le plafond peut être dépassé de quelques unités. C'est suffisant pour
// éviter une dérive du budget ; le plafond de dépense de la Console Anthropic reste
// la vraie limite. Les journées sont comptées en heure UTC.

const VERSION = '2026-12-16';
const ALLOWED_MODELS = ['claude-sonnet-5-5', 'claude-haiku-5-5'];
const MAX_TOKENS = 8000;
const ALLOWED_EFFORTS = ['low', 'medium', 'high'];
const MAX_BODY_BYTES = 6 * 1024 * 1024;      // relais (photos comprises)
const MAX_LESSON_BYTES = 300 * 1024;          // une leçon enregistrée
const QUOTA_TOTAL = 200;                      // appels relayés par jour
const QUOTA_IMAGES = 10;                      // dont appels avec images
const MAX_ESSAIS = 20;                        // codes faux par IP et par jour
const COUNTER_TTL = 2 * 24 * 3600;            // expiration des compteurs (secondes)
const LESSON_ID = /^u-[A-Za-z0-9_-]{1,40}$/;

function cors(env) {
  return {
    'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || 'https://romanpki.github.io',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, x-family-code',
    'Access-Control-Max-Age': '86400',
  };
}

function reply(env, status, obj) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json', ...cors(env) },
  });
}

// Comparaison en temps constant, pour ne pas laisser deviner le code caractère par caractère.
function sameCode(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

const today = () => new Date().toISOString().slice(0, 10);

async function readCount(kv, key) {
  try { return parseInt(await kv.get(key), 10) || 0; } catch { return 0; }
}
// Une écriture refusée par KV (limite d'une écriture par seconde) ne doit pas bloquer l'appel.
async function writeCount(kv, key, n) {
  try { await kv.put(key, String(n), { expirationTtl: COUNTER_TTL }); } catch { /* compteur approximatif */ }
}

async function readBody(request, env, max) {
  const len = Number(request.headers.get('content-length') || 0);
  if (len > max) return { error: reply(env, 413, { error: 'Requête trop longue' }) };
  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > max) return { error: reply(env, 413, { error: 'Requête trop longue' }) };
  try { return { body: JSON.parse(raw) }; } catch { return { error: reply(env, 400, { error: 'JSON invalide' }) }; }
}

function hasImages(messages) {
  return messages.some(m => Array.isArray(m?.content) && m.content.some(b => b?.type === 'image'));
}

// Vérifie le code famille, avec un plafond d'essais faux par IP (si KV présent).
async function checkCode(request, env) {
  const kv = env.LESSONS;
  const ip = request.headers.get('CF-Connecting-IP') || 'inconnue';
  const key = `essais:${ip}:${today()}`;
  if (kv) {
    const n = await readCount(kv, key);
    if (n >= MAX_ESSAIS) return reply(env, 429, { error: "Trop d'essais de code aujourd'hui. Réessaie demain." });
    if (!env.FAMILY_CODE || !sameCode(request.headers.get('x-family-code'), env.FAMILY_CODE)) {
      await writeCount(kv, key, n + 1);
      return reply(env, 401, { error: 'Code famille incorrect' });
    }
    return null;
  }
  if (!env.FAMILY_CODE || !sameCode(request.headers.get('x-family-code'), env.FAMILY_CODE)) {
    return reply(env, 401, { error: 'Code famille incorrect' });
  }
  return null;
}

async function relay(request, env) {
  const { body, error } = await readBody(request, env, MAX_BODY_BYTES);
  if (error) return error;

  if (!ALLOWED_MODELS.includes(body.model)) return reply(env, 400, { error: 'Modèle non autorisé' });
  if (!Array.isArray(body.messages)) return reply(env, 400, { error: 'messages manquant' });

  const kv = env.LESSONS;
  if (kv) {
    const d = today();
    const total = await readCount(kv, `quota:${d}:total`);
    if (total >= QUOTA_TOTAL) return reply(env, 429, { error: "Limite d'utilisation du jour atteinte. Reviens demain !" });
    if (hasImages(body.messages)) {
      const img = await readCount(kv, `quota:${d}:images`);
      if (img >= QUOTA_IMAGES) return reply(env, 429, { error: "Limite de leçons créées depuis une photo atteinte pour aujourd'hui. Reviens demain !" });
      await writeCount(kv, `quota:${d}:images`, img + 1);
    }
    await writeCount(kv, `quota:${d}:total`, total + 1);
  }

  const upstream = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: body.model,
      max_tokens: Math.min(Number(body.max_tokens) || 1000, MAX_TOKENS),
      messages: body.messages,
      ...(typeof body.system === 'string' ? { system: body.system } : {}),
      ...(ALLOWED_EFFORTS.includes(body.output_config?.effort) ? { output_config: { effort: body.output_config.effort } } : {}),
    }),
  });

  return new Response(await upstream.text(), {
    status: upstream.status,
    headers: { 'Content-Type': 'application/json', ...cors(env) },
  });
}

async function listLessons(env) {
  const kv = env.LESSONS;
  const lecons = [];
  let cursor;
  do {
    const page = await kv.list({ prefix: 'lecon:', cursor });
    for (const k of page.keys) {
      const v = await kv.get(k.name, 'json');
      if (v) lecons.push(v);
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  return reply(env, 200, { lecons });
}

async function saveLesson(request, env) {
  const { body, error } = await readBody(request, env, MAX_LESSON_BYTES);
  if (error) return error;
  if (!body || typeof body !== 'object' || Array.isArray(body)) return reply(env, 400, { error: 'Leçon invalide' });
  if (typeof body.id !== 'string' || !LESSON_ID.test(body.id)) return reply(env, 400, { error: 'Identifiant invalide' });
  if (typeof body.titre !== 'string' || !body.titre.trim()) return reply(env, 400, { error: 'Titre manquant' });
  if (!Array.isArray(body.questions) || !body.questions.length) return reply(env, 400, { error: 'Questions manquantes' });
  await env.LESSONS.put(`lecon:${body.id}`, JSON.stringify(body));
  return reply(env, 200, { ok: true, id: body.id });
}

async function deleteLesson(id, env) {
  if (!LESSON_ID.test(id)) return reply(env, 400, { error: 'Identifiant invalide' });
  await env.LESSONS.delete(`lecon:${id}`);
  return reply(env, 200, { ok: true });
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(env) });

    const path = new URL(request.url).pathname.replace(/\/+$/, '') || '/';
    const m = request.method;

    if (path === '/version') {
      if (m !== 'GET') return reply(env, 405, { error: 'Méthode non autorisée' });
      return reply(env, 200, { version: VERSION });
    }

    if (path === '/') {
      if (m !== 'POST') return reply(env, 405, { error: 'Méthode non autorisée' });
      const refus = await checkCode(request, env);
      if (refus) return refus;
      return relay(request, env);
    }

    const lessonMatch = path.match(/^\/lessons(?:\/([^/]+))?$/);
    if (lessonMatch) {
      const id = lessonMatch[1] ? decodeURIComponent(lessonMatch[1]) : null;
      const allowed = id ? m === 'DELETE' : (m === 'GET' || m === 'POST');
      if (!allowed) return reply(env, 405, { error: 'Méthode non autorisée' });
      const refus = await checkCode(request, env);
      if (refus) return refus;
      if (!env.LESSONS) return reply(env, 501, { error: 'Stockage non configuré' });
      if (id) return deleteLesson(id, env);
      return m === 'GET' ? listLessons(env) : saveLesson(request, env);
    }

    return reply(env, 404, { error: 'Adresse inconnue' });
  },
};
