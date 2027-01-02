// POST /api/contact : enregistre dans Brevo les contacts des formulaires « guides » et « contact »
import { enregistrer } from '../../lib/contacts.js';

const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } });
const txt = (v, n) => String(v || '').trim().slice(0, n);

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return json({ ok: false, error: 'origine' }, 403);
  let d;
  try { d = await request.json(); } catch (e) { return json({ ok: false, error: 'format' }, 400); }
  if (!d || typeof d !== 'object') return json({ ok: false, error: 'format' }, 400);
  const email = txt(d.email, 120);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json({ ok: false, error: 'email' }, 400);
  if (d.source !== 'guides' && d.source !== 'contact') return json({ ok: false, error: 'source' }, 400);
  if (d.source === 'guides' && d.consent !== true) return json({ ok: false, error: 'consent' }, 400);
  if (!env.BREVO_API_KEY) return json({ ok: false, error: 'config' }, 503);
  const champs = d.source === 'contact' ? { STRUCTURE: txt(d.structure, 80), BESOIN: txt(d.besoin, 80), ECHEANCE: txt(d.quand, 80) } : {};
  const ok = await enregistrer(env, { email, prenom: txt(d.prenom, 40), source: d.source, champs });
  return ok ? json({ ok: true }) : json({ ok: false, error: 'brevo' }, 502);
}
