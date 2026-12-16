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

const ALLOWED_MODELS = ['claude-sonnet-5-5', 'claude-haiku-5-5'];
const MAX_TOKENS = 8000;
const ALLOWED_EFFORTS = ['low', 'medium', 'high'];
const MAX_BODY_BYTES = 50_000;

function cors(env) {
  return {
    'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || 'https://romanpki.github.io',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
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

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(env) });
    if (request.method !== 'POST') return reply(env, 405, { error: 'Méthode non autorisée' });

    if (!env.FAMILY_CODE || !sameCode(request.headers.get('x-family-code'), env.FAMILY_CODE)) {
      return reply(env, 401, { error: 'Code famille incorrect' });
    }

    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return reply(env, 413, { error: 'Requête trop longue' });

    let body;
    try { body = JSON.parse(raw); } catch { return reply(env, 400, { error: 'JSON invalide' }); }

    if (!ALLOWED_MODELS.includes(body.model)) return reply(env, 400, { error: 'Modèle non autorisé' });
    if (!Array.isArray(body.messages)) return reply(env, 400, { error: 'messages manquant' });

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
  },
};
