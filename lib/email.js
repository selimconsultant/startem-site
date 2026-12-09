// Mise en page de l'e-mail « profil complet » (HTML compatible messageries)
import { PROFILS } from './profils.js';

const SITE = 'https://startemconsulting.com';
const CAL = 'https://cal.com/startemconsulting/20min';
const F = "'Outfit','Segoe UI',Helvetica,Arial,sans-serif";
const C = { g: '#1f5135', ink: '#0f2a1c', mint: '#a7f3d0', mintl: '#e8fbf2', or: '#FF8C42', ord: '#c2581b', orl: '#FFEEDF', grey: '#f2f3f1', mut: '#5b6b62', line: '#eef0ed' };

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// espaces insécables : petits mots, ponctuation double, dernier mot
const SHORT = /(^|[\s(«])(à|a|au|aux|ce|ces|de|des|du|d’|en|et|il|je|l’|la|le|les|on|ou|sa|se|ses|son|un|une|vos|votre|y|À|De|En|Et|Il|Je|La|Le|Les|On|Un|Une) /g;
function nb(t) {
  t = esc(t).replace(SHORT, (m, a, w) => a + w + '&nbsp;').replace(/ ([?!:;»])/g, '&nbsp;$1').replace(/« /g, '«&nbsp;');
  return t.replace(/ (\S+)$/, '&nbsp;$1');
}

function scores(x, y) {
  const ax = x >= 0 ? ['Émotion', x] : ['Raison', -x];
  const ay = y >= 0 ? ['Audace', y] : ['Tradition', -y];
  return [ax, ay].map(([l, v]) => [l, Math.round(50 + v * 50)]);
}

const sec = (n, title, body) => `
<tr><td style="padding:30px 40px;border-top:1px solid ${C.line}">
<table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td style="width:28px;height:28px;border-radius:14px;background:${C.g};color:#fff;font:700 14px ${F};text-align:center;vertical-align:middle">${n}</td>
<td style="padding-left:10px;font:800 23px/1.2 ${F};color:${C.ink};letter-spacing:-.4px">${title}</td></tr></table>
<div style="height:14px"></div>${body}</td></tr>`;
const P = t => `<p style="margin:0 0 12px;font:400 16px/1.6 ${F};color:${C.ink}">${t}</p>`;
const hl = t => `<span style="color:${C.or}">${t}</span>`;

function cards(list, color) {
  let rows = '';
  for (let i = 0; i < list.length; i += 2) {
    rows += '<tr>' + [list[i], list[i + 1]].map((c, j) => c ? `<td width="50%" valign="top" style="padding:${j ? '0 0 12px 6px' : '0 6px 12px 0'}"><div style="background:${C.grey};border-radius:16px;padding:16px 18px"><div style="font:700 16px/1.3 ${F};color:${color || C.ink};margin-bottom:5px">${nb(c[0])}</div><div style="font:400 14.5px/1.55 ${F};color:#33463b">${nb(c[1])}</div></div></td>` : '<td></td>').join('') + '</tr>';
  }
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>`;
}

export function render(k, prenom, x, y) {
  const p = PROFILS[k];
  if (!p) throw new Error('profil inconnu');
  const name = prenom ? esc(prenom.trim().slice(0, 40)) : '';
  const sc = scores(+x || 0, +y || 0);
  const strength = Math.hypot(+x || 0, +y || 0);
  const meter = k === 'cameleon' ? 'Personnalité encore floue' : (strength > 0.7 ? 'Personnalité très affirmée' : 'Personnalité bien présente');
  const bar = ([l, v]) => `<div style="font:600 14px ${F};color:${C.ink};margin:0 0 5px"><span>${l}</span><span style="float:right">${v}&nbsp;%</span></div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:14px"><tr><td style="background:${C.grey};border-radius:5px;height:10px;font-size:0;line-height:0"><div style="width:${v}%;height:10px;background:${C.g};border-radius:5px"></div></td></tr></table>`;

  const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&display=swap" rel="stylesheet">
<title>${esc(p.n)} : votre profil complet</title></head>
<body style="margin:0;padding:0;background:#e9ece8">
<div style="display:none;max-height:0;overflow:hidden">${esc(p.s)} Votre portrait, vos forces, votre angle mort et 5 actions concrètes.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e9ece8"><tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border-radius:22px;overflow:hidden">

<tr><td style="padding:24px 40px;border-bottom:1px solid ${C.line}"><a href="${SITE}" style="text-decoration:none;font:800 18px ${F};color:${C.ink}"><img src="${SITE}/images/logo-vert.png" width="11" height="32" alt="" style="vertical-align:middle;border:0;margin-right:10px">Startem Consulting</a></td></tr>

<tr><td style="padding:38px 40px 32px">
<span style="display:inline-block;background:${C.orl};color:${C.ink};font:700 14px ${F};padding:6px 14px;border-radius:999px">Votre entreprise est…</span>
<h1 style="margin:14px 0 10px;font:800 52px/1.02 ${F};letter-spacing:-1.8px;color:${C.g}">${esc(p.n)}.</h1>
<p style="margin:0;font:500 19px/1.5 ${F};color:${C.ink}">${nb(p.s)}</p></td></tr>

${sec(1, 'Votre portrait', (name ? P('Bonjour ' + name + ',') : P('Bonjour,')) + p.p.map(t => P(nb(t))).join('') + `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:6px"><tr>
<td width="190" valign="middle"><img src="${SITE}/images/profil/carte-${k}.png" width="190" height="190" alt="Votre place sur la carte : ${esc(sc[0][0])} et ${esc(sc[1][0])}" style="display:block;border:0"></td>
<td valign="middle" style="padding-left:22px">${bar(sc[0])}${bar(sc[1])}<span style="display:inline-block;background:${C.mintl};color:${C.g};font:700 13px ${F};padding:4px 12px;border-radius:999px">${meter}</span></td>
</tr></table>`)}

${sec(2, 'Vos forces, et comment ' + hl('vous en servir'), cards(p.f))}

${sec(3, 'Votre angle mort', `<div style="background:${C.orl};border-radius:16px;padding:18px 20px;margin:0 0 16px;font:500 16px/1.6 ${F};color:${C.ink}"><b style="color:${C.ord}">${nb(p.a[0])}</b> ${nb(p.a[1])}</div>`
  + P('Trois questions pour vérifier chez vous&nbsp;:')
  + p.q.map((t, i) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td width="34" valign="top" style="padding:11px 0"><div style="width:22px;height:22px;border-radius:11px;background:${C.orl};color:${C.ord};font:800 13px/22px ${F};text-align:center">?</div></td><td style="padding:10px 0;font:400 15.5px/1.55 ${F};color:${C.ink};${i < 2 ? 'border-bottom:1px dashed #e3e7e2' : ''}">${nb(t)}</td></tr></table>`).join(''))}

${sec(4, '5 actions à faire ' + hl('vous-même'), p.c.map((c, i) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td width="44" valign="top" style="padding:12px 0"><div style="width:30px;height:30px;border-radius:10px;background:${C.mint};color:${C.g};font:800 15px/30px ${F};text-align:center">${i + 1}</div></td><td style="padding:12px 0;${i < 4 ? 'border-bottom:1px solid ' + C.line : ''}"><div style="font:700 16px/1.45 ${F};color:${C.ink}">${nb(c[0])}</div><div style="font:400 15.5px/1.55 ${F};color:${C.ink}">${nb(c[1])}</div><div style="font:600 12.5px ${F};color:${C.mut};margin-top:4px">⏱ ${esc(c[2])}</div></td></tr></table>`).join(''))}

${sec(5, 'Vos profils voisins', P('En bougeant un peu, voici ce que vous pourriez devenir&nbsp;:') + cards(p.v.map(([kk, d]) => ['→ ' + PROFILS[kk].n, d]), C.g))}

${sec(6, (k === 'cameleon' ? 'Un Caméléon qui a choisi' : 'Un ' + p.n.replace(/^L[e’]\s?/, '') + ' qui fait ça bien').replace('Un Expert', 'Un Expert'), P(nb(p.e[0])) + `<p style="margin:6px 0 0;border-left:4px solid ${C.mint};padding:4px 0 4px 18px;font:italic 400 16px/1.6 ${F};color:#33463b">${nb(p.e[1])}</p>`)}

<tr><td style="padding:0 40px 34px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.g};border-radius:20px"><tr><td style="padding:30px">
<div style="font:800 23px/1.2 ${F};color:#fff;letter-spacing:-.4px;margin-bottom:12px">Le levier n°1 <span style="color:${C.mint}">pour votre profil</span></div>
<p style="margin:0 0 14px;font:400 16px/1.6 ${F};color:#d9efe3">Il y a une action qui change tout pour votre profil&nbsp;: <b style="color:#fff">${nb(p.l.charAt(0).toLowerCase() + p.l.slice(1))}</b>. La façon d’y arriver dépend de votre métier et de vos clients, alors je préfère vous l’expliquer de vive&nbsp;voix.</p>
<a href="${CAL}?notes=${encodeURIComponent('Mon profil au test : ' + p.n)}" style="display:inline-block;background:${C.mint};color:${C.ink};font:700 16px ${F};padding:14px 24px;border-radius:999px;text-decoration:none">📅 Réserver 20 minutes avec moi</a>
<p style="margin:14px 0 0;font:400 13.5px ${F};color:#d9efe3">Gratuit, en visio, sans engagement.</p>
</td></tr></table></td></tr>

<tr><td style="padding:0 40px 32px"><table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td width="56"><img src="${SITE}/images/profil/selim.jpg" width="56" height="56" alt="" style="display:block;border-radius:28px;border:0"></td>
<td style="padding-left:14px;font:400 15px/1.5 ${F};color:${C.ink}"><b>Sélim T.</b><br>Consultant en stratégie de communication · Startem Consulting<br><a href="${SITE}" style="color:${C.g}">startemconsulting.com</a></td></tr></table></td></tr>

<tr><td style="background:${C.ink};padding:22px 40px;font:400 12.5px/1.5 ${F};color:#a9bdb1">Vous recevez cet e-mail parce que vous avez fait le test sur startemconsulting.com et demandé votre profil complet. C’est un envoi unique&nbsp;: vous ne recevrez rien d’autre sans votre accord. Pour que vos données soient effacées, répondez simplement à cet e-mail. <a href="${SITE}/privacy" style="color:${C.mint}">Politique de confidentialité</a></td></tr>
</table></td></tr></table></body></html>`;

  const text = [`${p.n}. ${p.s}`, '', ...p.p, '', 'VOS FORCES', ...p.f.map(f => '- ' + f[0] + ' : ' + f[1]), '',
    'VOTRE ANGLE MORT', p.a.join(' '), ...p.q.map(q => '? ' + q), '', '5 ACTIONS À FAIRE VOUS-MÊME', ...p.c.map((c, i) => `${i + 1}. ${c[0]} ${c[1]} (${c[2]})`), '',
    'VOS PROFILS VOISINS', ...p.v.map(([kk, d]) => '- ' + PROFILS[kk].n + ' : ' + d), '', p.e.join(' '), '',
    'LE LEVIER N°1 : ' + p.l + '. Je vous l’explique en 20 minutes : ' + CAL, '', 'Sélim T. · Startem Consulting · ' + SITE].join('\n');

  return { subject: (name ? name + ', voici' : 'Voici') + ' le profil complet de votre entreprise : ' + p.n, html, text };
}
