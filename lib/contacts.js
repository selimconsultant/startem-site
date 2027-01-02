// Enregistre un contact du site dans Brevo (création ou mise à jour, sans l’inscrire à une liste d’envoi)
const API = 'https://api.brevo.com/v3';
const CHAMPS = {
  SOURCE: 'text', PROFIL_TEST: 'text', STRUCTURE: 'text', BESOIN: 'text', ECHEANCE: 'text',
  DATE_TEST: 'date', DATE_GUIDES: 'date', DATE_CONTACT: 'date'
};
const DATES = { test: 'DATE_TEST', guides: 'DATE_GUIDES', contact: 'DATE_CONTACT' };

let champPrenom = null; // nom du champ prénom dans ce compte ; null = champs pas encore vérifiés

const appel = (env, method, path, body) => fetch(API + path, {
  method,
  headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
  body: body && JSON.stringify(body)
});

// Les champs doivent exister dans Brevo : on crée ceux qui manquent
async function preparer(env) {
  if (champPrenom) return champPrenom;
  const r = await appel(env, 'GET', '/contacts/attributes');
  if (!r.ok) throw new Error('lecture des champs : ' + r.status);
  const noms = new Set(((await r.json()).attributes || []).map(a => a.name));
  const prenom = !noms.has('PRENOM') && noms.has('FIRSTNAME') ? 'FIRSTNAME' : 'PRENOM';
  const manquants = Object.entries({ ...CHAMPS, [prenom]: 'text' }).filter(([n]) => !noms.has(n));
  const res = await Promise.all(manquants.map(([n, type]) => appel(env, 'POST', '/contacts/attributes/normal/' + n, { type })));
  const ko = res.findIndex(x => !x.ok);
  if (ko >= 0) console.error('Brevo, champ non créé :', manquants[ko][0], res[ko].status);
  else champPrenom = prenom;
  return prenom;
}

// source : 'test', 'guides' ou 'contact'. Renvoie true si le contact est enregistré.
export async function enregistrer(env, { email, prenom, source, champs = {} }) {
  if (!env.BREVO_API_KEY) return false;
  try {
    let nomPrenom = 'PRENOM';
    try { nomPrenom = await preparer(env); } catch (e) { console.error('Brevo,', e.message); }
    const attributes = { SOURCE: source, [DATES[source]]: new Date().toISOString().slice(0, 10) };
    if (prenom) attributes[nomPrenom] = prenom;
    for (const [n, v] of Object.entries(champs)) if (v) attributes[n] = v;

    let r = await appel(env, 'POST', '/contacts', { email, attributes, updateEnabled: true });
    if (r.status === 400) {
      // un champ refusé ne doit pas faire perdre le contact : on garde au moins l’adresse
      console.error('Brevo, champs refusés :', (await r.text()).slice(0, 300));
      r = await appel(env, 'POST', '/contacts', { email, updateEnabled: true });
    }
    if (!r.ok) console.error('Brevo, contact non enregistré :', r.status);
    return r.ok;
  } catch (e) {
    console.error('Brevo, contact non enregistré :', e.message);
    return false;
  }
}
