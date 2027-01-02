// POST /api/profil : envoie le profil complet du test par e-mail et enregistre le contact (via Brevo)
import { render } from '../../lib/email.js';
import { PROFILS } from '../../lib/profils.js';
import { enregistrer } from '../../lib/contacts.js';

const REPLY_TO = 'selim.consultant@gmail.com';
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } });

export async function onRequestPost({ request, env, waitUntil }) {
  let d;
  try { d = await request.json(); } catch (e) { return json({ ok: false, error: 'format' }, 400); }
  if (d.site) return json({ ok: true }); // pot de miel
  const email = String(d.email || '').trim().slice(0, 120);
  const prenom = String(d.prenom || '').trim().slice(0, 40);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json({ ok: false, error: 'email' }, 400);
  if (!PROFILS[d.k]) return json({ ok: false, error: 'profil' }, 400);
  if (d.consent !== true) return json({ ok: false, error: 'consent' }, 400);
  if (!env.BREVO_API_KEY) return json({ ok: false, error: 'config' }, 503);
  // en arrière-plan : ne ralentit pas l’envoi, et le contact est gardé même si l’e-mail échoue
  waitUntil(enregistrer(env, { email, prenom, source: 'test', champs: { PROFIL_TEST: PROFILS[d.k].n } }));
  const x = Math.max(-1, Math.min(1, +d.x || 0)), y = Math.max(-1, Math.min(1, +d.y || 0));
  const m = render(d.k, prenom, x, y, new URL(request.url).origin);
  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({
      sender: { name: 'Sélim T. · Startem Consulting', email: env.PROFIL_FROM || 'selim@startemconsulting.com' },
      to: [{ email, name: prenom || undefined }],
      replyTo: { email: REPLY_TO, name: 'Sélim T.' },
      subject: m.subject, htmlContent: m.html, textContent: m.text, tags: ['profil-test']
    })
  });
  if (!r.ok) return json({ ok: false, error: 'envoi' }, 502);
  return json({ ok: true });
}
