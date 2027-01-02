// L'Antisèche · fonction intermédiaire « mode famille » (Cloudflare Worker)
//
// Reçoit les requêtes du site avec un code famille, vérifie le code,
// puis appelle l'API Anthropic avec la clé gardée côté serveur.
// La clé n'est jamais envoyée au navigateur.
//
// Variables à définir dans Cloudflare (Settings > Variables and Secrets) :
//   ANTHROPIC_API_KEY  (secret)  clé dédiée, avec plafond de dépense
//   FAMILY_CODE        (secret)  code saisi sur les iPad des enfants (nom « famille »)
//   EXTRA_CODES        (secret, facultatif) autres codes nommés, séparés par des virgules :
//                                nom:code,nom2:code2 (ex. 3e:monCodeSecret). Chaque code a
//                                ses propres plafonds du jour et son compteur de consommation.
//   MEME_FAMILLE       (texte, facultatif) noms de EXTRA_CODES qui partagent les leçons du
//                                code famille, séparés par des virgules (ex. 3e). Les autres
//                                codes ont chacun leur propre bibliothèque de leçons.
//   ALLOWED_ORIGIN     (texte)   ex. https://romanpki.github.io
// Liaison facultative (Bindings) :
//   LESSONS            (KV)      leçons créées depuis une photo + compteurs de quotas.
//                                Sans elle, le relais marche sans quotas et les routes
//                                /lessons répondent 501.
//
// Routes :
//   POST /                 relais vers l'API Anthropic (code famille)
//   GET  /lessons          liste des leçons de la bibliothèque du code
//   POST /lessons          enregistre une leçon dans cette bibliothèque
//   DELETE /lessons/<id>   supprime une leçon de cette bibliothèque
//   GET  /usage            consommation du mois par code (code famille : tous les codes ;
//                          autre code : le sien seulement)
//   GET  /version          version du Worker (sans code)
//
// Limites de KV : les écritures sont « à cohérence éventuelle » (une valeur écrite
// peut mettre jusqu'à une minute à être vue partout) et une même clé ne peut être
// écrite qu'une fois par seconde. Les compteurs ci-dessous (lecture puis écriture,
// sans transaction) sont donc approximatifs : deux appels simultanés peuvent compter
// pour un, et le plafond peut être dépassé de quelques unités. C'est suffisant pour
// éviter une dérive du budget ; le plafond de dépense de la Console Anthropic reste
// la vraie limite. Les journées sont comptées en heure UTC.

const VERSION = '2027-01-02';
const ALLOWED_MODELS = ['claude-sonnet-5-5', 'claude-haiku-5-5'];
const MAX_TOKENS = 8000;
const ALLOWED_EFFORTS = ['low', 'medium', 'high'];
const MAX_BODY_BYTES = 6 * 1024 * 1024;      // relais (photos comprises)
const MAX_LESSON_BYTES = 300 * 1024;          // une leçon enregistrée
const QUOTA_TOTAL = 200;                      // appels relayés par jour et par code
const QUOTA_IMAGES = 10;                      // dont appels avec images, par code
const QUOTA_GLOBAL = 400;                     // tous codes confondus, par jour
// Prix en dollars par million de tokens (entrée, sortie), pour l'estimation du coût.
const PRIX = { 'claude-sonnet-5-5': [2, 10], 'claude-haiku-5-5': [0.10, 0.50] };
const USAGE_TTL = 400 * 24 * 3600;            // compteurs mensuels gardés ~13 mois
const NOM_CODE = /^[A-Za-z0-9_-]{1,20}$/;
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

// Liste des codes acceptés : FAMILY_CODE (nom « famille ») + EXTRA_CODES « nom:code,… ».
function codes(env) {
  const out = [];
  if (env.FAMILY_CODE) out.push({ nom: 'famille', code: env.FAMILY_CODE });
  String(env.EXTRA_CODES || '').split(',').forEach(e => {
    const i = e.indexOf(':');
    if (i < 1) return;
    const nom = e.slice(0, i).trim(), code = e.slice(i + 1).trim();
    if (NOM_CODE.test(nom) && nom !== 'famille' && code) out.push({ nom, code });
  });
  return out;
}

// Nom du code reçu, ou null. Tous les codes sont comparés (temps constant par code).
function nomDuCode(request, env) {
  const recu = request.headers.get('x-family-code');
  let nom = null;
  for (const c of codes(env)) if (sameCode(recu, c.code) && !nom) nom = c.nom;
  return nom;
}

// Vérifie le code, avec un plafond d'essais faux par IP (si KV présent).
// Renvoie { nom } si le code est bon, { refus } sinon.
async function checkCode(request, env) {
  const kv = env.LESSONS;
  const ip = request.headers.get('CF-Connecting-IP') || 'inconnue';
  const key = `essais:${ip}:${today()}`;
  if (kv) {
    const n = await readCount(kv, key);
    if (n >= MAX_ESSAIS) return { refus: reply(env, 429, { error: "Trop d'essais de code aujourd'hui. Réessaie demain." }) };
    const nom = nomDuCode(request, env);
    if (!nom) {
      await writeCount(kv, key, n + 1);
      return { refus: reply(env, 401, { error: 'Code famille incorrect' }) };
    }
    return { nom };
  }
  const nom = nomDuCode(request, env);
  return nom ? { nom } : { refus: reply(env, 401, { error: 'Code famille incorrect' }) };
}

const mois = () => new Date().toISOString().slice(0, 7);

// Ajoute un appel au compteur mensuel du code (approximatif, comme les quotas).
async function noterUsage(kv, nom, model, img, texte) {
  try {
    let u = {};
    try { u = JSON.parse(texte).usage || {}; } catch { /* réponse sans usage */ }
    const inTok = (u.input_tokens || 0) + (u.cache_creation_input_tokens || 0) + (u.cache_read_input_tokens || 0);
    const outTok = u.output_tokens || 0;
    const [pin, pout] = PRIX[model] || [0, 0];
    const key = `usage:${mois()}:${nom}`;
    const cur = JSON.parse(await kv.get(key) || '{}');
    const n = {
      appels: (cur.appels || 0) + 1,
      images: (cur.images || 0) + (img ? 1 : 0),
      entree: (cur.entree || 0) + inTok,
      sortie: (cur.sortie || 0) + outTok,
      cout: Math.round(((cur.cout || 0) + (inTok * pin + outTok * pout) / 1e6) * 1e5) / 1e5,
    };
    await kv.put(key, JSON.stringify(n), { expirationTtl: USAGE_TTL });
  } catch { /* compteur approximatif */ }
}

async function getUsage(env, nom) {
  const kv = env.LESSONS;
  const noms = nom === 'famille' ? codes(env).map(c => c.nom) : [nom];
  const now = new Date();
  const prev = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1)).toISOString().slice(0, 7);
  const out = {};
  for (const m of [mois(), prev]) {
    out[m] = {};
    for (const n of noms) {
      try { out[m][n] = JSON.parse(await kv.get(`usage:${m}:${n}`) || 'null') || { appels: 0, images: 0, entree: 0, sortie: 0, cout: 0 }; }
      catch { out[m][n] = null; }
    }
  }
  return reply(env, 200, { code: nom, mois: out });
}

async function relay(request, env, nom, ctx) {
  const { body, error } = await readBody(request, env, MAX_BODY_BYTES);
  if (error) return error;

  if (!ALLOWED_MODELS.includes(body.model)) return reply(env, 400, { error: 'Modèle non autorisé' });
  if (!Array.isArray(body.messages)) return reply(env, 400, { error: 'messages manquant' });

  const kv = env.LESSONS;
  const img = hasImages(body.messages);
  if (kv) {
    const d = today();
    // « famille » garde les clés d'origine ; les autres codes ont les leurs.
    const pre = nom === 'famille' ? `quota:${d}` : `quota:${d}:${nom}`;
    const global = await readCount(kv, `quota:${d}:global`);
    const total = await readCount(kv, `${pre}:total`);
    if (total >= QUOTA_TOTAL || global >= QUOTA_GLOBAL) return reply(env, 429, { error: "Limite d'utilisation du jour atteinte. Reviens demain !" });
    if (img) {
      const nImg = await readCount(kv, `${pre}:images`);
      if (nImg >= QUOTA_IMAGES) return reply(env, 429, { error: "Limite de leçons créées depuis une photo atteinte pour aujourd'hui. Reviens demain !" });
      await writeCount(kv, `${pre}:images`, nImg + 1);
    }
    await writeCount(kv, `${pre}:total`, total + 1);
    await writeCount(kv, `quota:${d}:global`, global + 1);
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

  const texte = await upstream.text();
  if (kv && upstream.ok) {
    const p = noterUsage(kv, nom, body.model, img, texte);
    if (ctx && ctx.waitUntil) ctx.waitUntil(p); else await p;
  }
  return new Response(texte, {
    status: upstream.status,
    headers: { 'Content-Type': 'application/json', ...cors(env) },
  });
}

// Début des clés KV de la bibliothèque d'un code : « lecon: » pour le code famille et les
// noms de MEME_FAMILLE, « lecon-<nom>: » pour les autres (un nom ne contient pas « : »).
function bibliotheque(env, nom) {
  const memes = String(env.MEME_FAMILLE || '').split(',').map(n => n.trim().toLowerCase());
  return nom === 'famille' || memes.includes(nom.toLowerCase()) ? 'lecon:' : `lecon-${nom}:`;
}

async function listLessons(env, prefix) {
  const kv = env.LESSONS;
  const lecons = [];
  let cursor;
  do {
    const page = await kv.list({ prefix, cursor });
    for (const k of page.keys) {
      const v = await kv.get(k.name, 'json');
      if (v) lecons.push(v);
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  return reply(env, 200, { lecons });
}

async function saveLesson(request, env, prefix) {
  const { body, error } = await readBody(request, env, MAX_LESSON_BYTES);
  if (error) return error;
  if (!body || typeof body !== 'object' || Array.isArray(body)) return reply(env, 400, { error: 'Leçon invalide' });
  if (typeof body.id !== 'string' || !LESSON_ID.test(body.id)) return reply(env, 400, { error: 'Identifiant invalide' });
  if (typeof body.titre !== 'string' || !body.titre.trim()) return reply(env, 400, { error: 'Titre manquant' });
  if (!Array.isArray(body.questions) || !body.questions.length) return reply(env, 400, { error: 'Questions manquantes' });
  await env.LESSONS.put(prefix + body.id, JSON.stringify(body));
  return reply(env, 200, { ok: true, id: body.id });
}

async function deleteLesson(id, env, prefix) {
  if (!LESSON_ID.test(id)) return reply(env, 400, { error: 'Identifiant invalide' });
  await env.LESSONS.delete(prefix + id);
  return reply(env, 200, { ok: true });
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(env) });

    const path = new URL(request.url).pathname.replace(/\/+$/, '') || '/';
    const m = request.method;

    if (path === '/version') {
      if (m !== 'GET') return reply(env, 405, { error: 'Méthode non autorisée' });
      return reply(env, 200, { version: VERSION });
    }

    if (path === '/') {
      if (m !== 'POST') return reply(env, 405, { error: 'Méthode non autorisée' });
      const { nom, refus } = await checkCode(request, env);
      if (refus) return refus;
      return relay(request, env, nom, ctx);
    }

    if (path === '/usage') {
      if (m !== 'GET') return reply(env, 405, { error: 'Méthode non autorisée' });
      const { nom, refus } = await checkCode(request, env);
      if (refus) return refus;
      if (!env.LESSONS) return reply(env, 501, { error: 'Stockage non configuré' });
      return getUsage(env, nom);
    }

    const lessonMatch = path.match(/^\/lessons(?:\/([^/]+))?$/);
    if (lessonMatch) {
      const id = lessonMatch[1] ? decodeURIComponent(lessonMatch[1]) : null;
      const allowed = id ? m === 'DELETE' : (m === 'GET' || m === 'POST');
      if (!allowed) return reply(env, 405, { error: 'Méthode non autorisée' });
      const { nom, refus } = await checkCode(request, env);
      if (refus) return refus;
      if (!env.LESSONS) return reply(env, 501, { error: 'Stockage non configuré' });
      const prefix = bibliotheque(env, nom);
      if (id) return deleteLesson(id, env, prefix);
      return m === 'GET' ? listLessons(env, prefix) : saveLesson(request, env, prefix);
    }

    return reply(env, 404, { error: 'Adresse inconnue' });
  },
};
