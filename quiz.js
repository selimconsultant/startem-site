/* Quiz « Si votre entreprise était une personne… » – Startem Consulting */
(function(){
  var root = document.querySelector('[data-quiz]');
  if(!root) return;

  // Chaque réponse : [texte, émotion(+)/raison(-), audace(+)/tradition(-)]
  var Q = [
    ['Si votre entreprise était une voiture ?', [['Un break familial increvable', 1, -2], ['Une berline allemande impeccable', -2, -1], ['Un van aménagé plein de couleurs', 2, 1], ['Un prototype électrique', -1, 2]]],
    ['Un client vous découvre. Il doit d’abord sentir…', [['Qu’il est entre de bonnes mains', -1, -2], ['Qu’il va apprendre quelque chose', -2, 0], ['Qu’il est un peu chez lui', 2, -1], ['Qu’il vit quelque chose de différent', 0, 2]]],
    ['Votre mot préféré ?', [['Fiabilité', -1, -2], ['Précision', -2, 0], ['Proximité', 2, -1], ['Liberté', 1, 2]]],
    ['On vous remercie le plus souvent pour…', [['Votre sérieux', 0, -2], ['Vos conseils', -2, 0], ['Votre gentillesse', 2, 0], ['Vos idées', 0, 2]]],
    ['Votre vitrine idéale montre…', [['Vos garanties et vos années d’expérience', -1, -2], ['Un avant / après chiffré', -2, 1], ['Votre équipe qui sourit', 2, -1], ['Un parti pris qui fait réagir', 1, 2]]],
    ['Si votre marque était une musique ?', [['Du classique', -1, -2], ['Du jazz', 1, 1], ['De la chanson française', 2, -1], ['De l’électro', -1, 2]]],
    ['Un concurrent fait le buzz. Vous…', [['Restez sur vos rails', 0, -2], ['Analysez ce qui marche', -2, 0], ['Appelez vos clients fidèles', 2, -1], ['Faites exactement l’inverse', 0, 2]]],
    ['Vous parlez à vos clients…', [['Avec un vouvoiement soigné', -1, -1], ['De façon technique et précise', -2, 0], ['En tutoyant, comme à des amis', 2, 0], ['Avec humour et franc-parler', 1, 2]]],
    ['Votre entreprise dans 5 ans ?', [['La référence du coin', 1, -2], ['L’expert que tout le monde cite', -2, 0], ['Une grande famille de clients fidèles', 2, -1], ['Quelque chose qui n’existe pas encore', -1, 2]]],
    ['Une couleur pour votre enseigne ?', [['Bleu marine', -1, -1], ['Gris anthracite', -2, -1], ['Orange chaleureux', 2, 0], ['Violet électrique', 1, 2]]]
  ];

  var P = {
    rebelle: {t: 'Elle bouscule les habitudes de son secteur.', m: 'faire du bruit sans toujours fidéliser', n: 'Le Rebelle', s: 'Vous bousculez les habitudes de votre secteur.',
      p: 'Votre entreprise ne fait rien comme les autres, et c’est voulu. On vous remarque, on parle de vous, et vos clients aiment l’idée de sortir du lot avec vous.',
      f: ['Une marque mémorable', 'Elle attire les clients lassés du « comme d’habitude »'],
      a: 'Faire du bruit sans fidéliser. On vous découvre avec plaisir, mais on ne sait pas toujours pourquoi revenir.',
      c: ['Écrivez noir sur blanc ce contre quoi vous vous battez : c’est votre meilleur message.', 'Ajoutez une preuve rassurante à chaque prise de parole audacieuse (un avis, un chiffre, une garantie).'],
      l: 'Transformer votre audace en fidélité'},
    createur: {t: 'Son style se reconnaît au premier coup d’œil.', m: 'soigner la forme au point d’oublier de dire clairement ce que je vends', n: 'Le Créateur', s: 'Votre style se reconnaît au premier coup d’œil.',
      p: 'Vous avez du goût et une patte. Vos clients viennent autant pour ce que vous faites que pour la façon dont vous le faites.',
      f: ['Une identité forte et cohérente', 'Des clients qui deviennent fans'],
      a: 'Soigner la forme et oublier de dire clairement ce que vous vendez, à qui, et à quel prix d’effort.',
      c: ['Vérifiez qu’un inconnu comprend votre offre en 5 secondes sur votre site.', 'Racontez les coulisses : votre façon de créer est un contenu en soi.'],
      l: 'Rendre votre offre aussi claire que votre style'},
    bienveillant: {t: 'Elle prend soin des gens avant de leur vendre.', m: 'ne jamais oser parler de mes résultats', n: 'Le Bienveillant', s: 'Vous prenez soin des gens avant de leur vendre.',
      p: 'L’écoute et l’attention sont au cœur de votre entreprise. On se sent compris chez vous, et vos clients vous recommandent volontiers.',
      f: ['Une confiance très forte', 'Un bouche-à-oreille naturel'],
      a: 'Ne jamais oser parler de vos résultats. Par modestie, vous laissez des concurrents moins bons occuper le terrain.',
      c: ['Demandez à 3 clients un avis écrit cette semaine, et affichez-les.', 'Parlez des changements concrets que vous apportez, pas seulement de votre attention.'],
      l: 'Assumer vos résultats sans perdre votre douceur'},
    voisin: {t: 'Proche et fidèle, on y revient toujours.', m: 'compter sur le bouche-à-oreille et oublier les nouveaux clients', n: 'Le Voisin', s: 'On vous connaît, on vous fait confiance, on revient.',
      p: 'Votre entreprise est proche, accessible et fidèle. Vos clients vous connaissent par votre prénom, et ils reviennent depuis des années.',
      f: ['Une clientèle fidèle', 'Une image chaleureuse et sincère'],
      a: 'Compter sur le bouche-à-oreille et oublier les nouveaux clients : un inconnu ne trouve rien qui lui dise pourquoi vous plutôt qu’un autre.',
      c: ['Mettez votre visage et votre histoire en avant, en ligne comme sur place.', 'Faites la liste de ce que vos clients fidèles disent de vous : c’est votre message.'],
      l: 'Faire venir de nouveaux clients sans perdre votre âme'},
    pilier: {t: 'On sait que ce sera bien fait.', m: 'devenir invisible à force d’être sérieux', n: 'Le Pilier', s: 'On vient chez vous parce qu’on sait que ce sera bien fait.',
      p: 'Sérieux, fiable, solide : votre entreprise rassure. Vous tenez vos promesses, et vos clients le savent.',
      f: ['Une réputation de sérieux', 'Des clients rassurés'],
      a: 'Devenir invisible à force d’être sérieux. On vous fait confiance, mais on vous oublie quand il s’agit de recommander quelqu’un.',
      c: ['Trouvez un détail qui vous rend unique et répétez-le partout.', 'Montrez votre savoir-faire en images : les coulisses rassurent et marquent les esprits.'],
      l: 'Rester rassurant tout en devenant mémorable'},
    expert: {t: 'Elle sait, et elle explique.', m: 'parler technique à des clients qui veulent surtout être rassurés', n: 'L’Expert', s: 'Vous savez, et vous expliquez.',
      p: 'Votre force, c’est la maîtrise. On vient vous voir pour votre savoir, vos conseils et votre précision.',
      f: ['Une crédibilité forte', 'Des clients qui l’écoutent'],
      a: 'Parler technique à des clients qui veulent simplement être rassurés. Ce qui est évident pour vous ne l’est pas pour eux.',
      c: ['Relisez votre site comme un client débutant et chassez le jargon.', 'Partagez un conseil utile par semaine : votre expertise devient visible.'],
      l: 'Rendre votre expertise simple et désirable'},
    champion: {t: 'Elle vise la performance et le montre.', m: 'paraître froid à force de parler performance', n: 'Le Champion', s: 'Vous visez la performance et vous le montrez.',
      p: 'Résultats, efficacité, exigence : votre entreprise avance vite et bien. Vos clients viennent chercher de la performance.',
      f: ['Des résultats concrets à montrer', 'Une image d’efficacité'],
      a: 'Paraître froid ou arrogant. À force de parler performance, on oublie les personnes derrière.',
      c: ['Montrez l’équipe et les clients derrière les chiffres.', 'Racontez un échec surmonté : cela rend votre réussite crédible et humaine.'],
      l: 'Ajouter de la chaleur à votre performance'},
    visionnaire: {t: 'Elle voit avant les autres où va son métier.', m: 'être trop en avance pour être compris', n: 'Le Visionnaire', s: 'Vous voyez avant les autres où va votre métier.',
      p: 'Vous avez toujours un coup d’avance. Votre entreprise innove, anticipe et entraîne ses clients vers ce qui vient.',
      f: ['Une longueur d’avance', 'Une image moderne et inspirante'],
      a: 'Être trop en avance pour être compris. Vos clients ne voient pas toujours ce que votre nouveauté change pour eux, aujourd’hui.',
      c: ['Traduisez chaque innovation en bénéfice concret, en une phrase.', 'Prenez la parole sur l’avenir de votre secteur : vous êtes légitime pour le faire.'],
      l: 'Faire comprendre votre vision dès aujourd’hui'},
    cameleon: {t: 'Elle s’adapte à tout le monde.', m: 'vouloir plaire à tous, au risque qu’on ne se souvienne pas de moi', n: 'Le Caméléon', s: 'Vous essayez de plaire à tout le monde.',
      p: 'Votre entreprise sait s’adapter à chaque client, et c’est une vraie qualité. Mais vos réponses montrent une personnalité encore floue.',
      f: ['Une grande capacité d’adaptation', 'Tout reste possible pour votre image'],
      a: 'Personne ne se souvient de vous. Une marque qui parle à tout le monde ne parle vraiment à personne.',
      c: ['Choisissez le client que vous préférez servir, et parlez d’abord à lui.', 'Trouvez 3 mots qui vous décrivent, et supprimez de votre site tout ce qui les contredit.'],
      l: 'Trouver la personnalité qui vous fera choisir'}
  };

  var SHORT = /(^|[\s(«])(de|des|du|d’|et|à|au|aux|en|la|le|les|l’|un|une|ou|je|Je|De|Le|La|Les|Un|Une|En|Et|À|ce|se|sa|son|ses|vos|votre|on|On|il|Il) /g;
  function nb(t){ return t.replace(SHORT, function(m, a, w){ return a + w + ' '; }).replace(/ ([?!:;»])/g, ' $1').replace(/« /g, '« '); }
  function el(tag, cls, txt){ var e = document.createElement(tag); if(cls) e.className = cls; if(txt != null) e.textContent = nb(txt); return e; }

  var stage = root.querySelector('.qz-stage');
  var bar = root.querySelector('.qz-bar i');
  var count = root.querySelector('.qz-count');
  var answers = [];
  // Sur téléphone : le test passe en plein écran, comme une appli
  var phoneQ = window.matchMedia('(max-width: 900px)');
  var qx = document.createElement('button'); qx.type = 'button'; qx.className = 'qz-x'; qx.setAttribute('aria-label', 'Quitter le test'); qx.textContent = '✕';
  qx.addEventListener('click', function(){ if(confirmQuit()) location.href = location.pathname.indexOf('/test/resultat') === 0 ? '/test' : location.pathname; });
  function confirmQuit(){ return true; }
  root.querySelector('.qz-top').prepend(qx);
  function full(on){ document.body.classList.toggle('qz-full', on && phoneQ.matches); if(on && phoneQ.matches) window.scrollTo(0, 0); }

  var orders = [];
  function shuffle(n){ var o = []; for(var i = 0; i < n; i++) o.push(i); for(var j = n - 1; j > 0; j--){ var r = Math.floor(Math.random() * (j + 1)); var t = o[j]; o[j] = o[r]; o[r] = t; } return o; }
  function start(){
    answers = []; orders = [];
    root.classList.add('playing');
    root.classList.remove('done');
    full(true);
    show(0);
  }

  function show(i){
    bar.style.width = (i / Q.length * 100) + '%';
    count.textContent = 'Question ' + (i + 1) + ' sur ' + Q.length;
    stage.innerHTML = '';
    var box = el('div', 'qz-q');
    var h = el('h2', null, Q[i][0]); h.tabIndex = -1;
    box.appendChild(h);
    var opts = el('div', 'qz-opts');
    if(!orders[i]) orders[i] = shuffle(Q[i][1].length);
    orders[i].forEach(function(k, pos){ var o = Q[i][1][k];
      var b = el('button', 'qz-opt');
      b.type = 'button';
      b.appendChild(el('span', 'qz-k', 'ABCD'.charAt(pos)));
      if(answers[i] === k) b.classList.add('was');
      b.appendChild(el('span', null, o[0]));
      b.addEventListener('click', function(){
        answers[i] = k;
        b.classList.add('on');
        setTimeout(function(){ i + 1 < Q.length ? show(i + 1) : result(); }, 260);
      });
      opts.appendChild(b);
    });
    box.appendChild(opts);
    if(i > 0){
      var back = el('button', 'qz-back', '← Question précédente');
      back.type = 'button';
      back.addEventListener('click', function(){ show(i - 1); });
      box.appendChild(back);
    }
    stage.appendChild(box);
    h.focus({preventScroll: true});
    if(document.body.classList.contains('qz-full')){ root.scrollTop = 0; } else {
    var t = root.getBoundingClientRect().top;
    if(t < 0 || t > innerHeight * 0.5) root.scrollIntoView({behavior: 'smooth', block: 'start'}); }
    if(navigator.vibrate && phoneQ.matches) try{ navigator.vibrate(8); }catch(e){}
  }

  function profile(x, y){
    if(Math.hypot(x, y) < 0.22) return 'cameleon';
    var a = Math.atan2(y, x) * 180 / Math.PI;
    var keys = ['bienveillant', 'createur', 'rebelle', 'visionnaire', 'champion', 'expert', 'pilier', 'voisin'];
    var idx = Math.round(((a + 360) % 360) / 45) % 8;
    return keys[idx];
  }

  function map(x, y){
    var cx = 160 + x * 120, cy = 160 - y * 120;
    var ns = 'http://www.w3.org/2000/svg';
    var s = '<svg viewBox="0 0 320 320" role="img" aria-label="Votre position sur la carte des personnalités de marque">'
      + '<line x1="30" y1="160" x2="290" y2="160" stroke="#cfd8d2" stroke-width="2"/><line x1="160" y1="30" x2="160" y2="290" stroke="#cfd8d2" stroke-width="2"/>'
      + '<circle cx="160" cy="160" r="26" fill="#FFEEDF" stroke="#FF8C42" stroke-dasharray="4 4"/>'
      + '<text x="160" y="20" text-anchor="middle">Audace</text><text x="160" y="312" text-anchor="middle">Tradition</text>'
      + '<text x="30" y="150">Raison</text><text x="290" y="150" text-anchor="end">Émotion</text>'
      + '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="16" fill="#FF8C42" opacity=".25"><animate attributeName="r" values="12;22;12" dur="2.4s" repeatCount="indefinite"/></circle>'
      + '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="9" fill="#1f5135" stroke="#fff" stroke-width="3"/>'
      + '</svg>';
    return s;
  }


  function wrap(c, text, x, y, maxW, lh){
    var words = text.split(' '), line = '', lines = [];
    words.forEach(function(w){ var t = line ? line + ' ' + w : w; if(c.measureText(t).width > maxW && line){ lines.push(line); line = w; } else line = t; });
    if(line) lines.push(line);
    // pas de petit mot en fin de ligne
    for(var i = 0; i < lines.length - 1; i++){ var m = lines[i].match(/ (de|des|du|et|à|au|en|la|le|les|un|une|ou|vos|votre|ce|se)$/); if(m){ lines[i] = lines[i].slice(0, -m[0].length); lines[i + 1] = m[1] + ' ' + lines[i + 1]; } }
    lines.forEach(function(l, i){ c.fillText(l, x, y + i * lh); });
    return y + lines.length * lh;
  }
  function rr(c, x, y, w, h, r){ c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function drawCard(cv, p, px, py, meter){
    var c = cv.getContext('2d');
    var go = function(logo){
      var F = "'Outfit', sans-serif", W = 1080, M = 64, IW = W - 2 * M;
      c.textAlign = 'left'; c.textBaseline = 'alphabetic';
      c.fillStyle = '#fff'; c.fillRect(0, 0, W, 1350);
      c.save(); c.translate(960, 40); c.rotate(12 * Math.PI / 180); c.fillStyle = '#a7f3d0'; rr(c, -130, -130, 300, 300, 60); c.fill(); c.restore();
      var bx = M;
      if(logo){ var lh = 56, lw = logo.width * lh / logo.height; c.drawImage(logo, M, 60, lw, lh); bx = M + lw + 14; }
      c.fillStyle = '#0f2a1c'; c.font = '700 28px ' + F; c.fillText('Startem Consulting', bx, 99);
      c.fillStyle = '#FFEEDF'; rr(c, M, 162, 330, 52, 26); c.fill();
      c.fillStyle = '#0f2a1c'; c.font = '700 25px ' + F; c.fillText('Mon entreprise est…', M + 24, 197);
      c.fillStyle = '#1f5135'; c.font = '800 104px ' + F; var yy = wrap(c, p.n, M - 4, 318, IW, 104);
      c.fillStyle = '#0f2a1c'; c.font = '600 34px ' + F; yy = wrap(c, p.t, M, yy - 30, IW, 44);
      // cartouche forces
      var y0 = yy + 22, hh = 320, lw2 = 530, rw = IW - lw2 - 22;
      c.fillStyle = '#1f5135'; rr(c, M, y0, lw2, hh, 32); c.fill();
      c.fillStyle = '#a7f3d0'; c.font = '700 24px ' + F; c.fillText('MES FORCES', M + 34, y0 + 56);
      var fy = y0 + 112;
      p.f.forEach(function(t){ c.fillStyle = '#a7f3d0'; c.beginPath(); c.arc(M + 44, fy - 11, 8, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = '700 32px ' + F; fy = wrap(c, t, M + 68, fy, lw2 - 100, 40) + 34; });
      // cartouche carte
      var rx0 = M + lw2 + 22;
      c.fillStyle = '#f2f5f1'; rr(c, rx0, y0, rw, hh, 32); c.fill();
      c.fillStyle = '#4b5f53'; c.font = '700 24px ' + F; c.fillText('MA PLACE', rx0 + 30, y0 + 56);
      var cx = rx0 + rw / 2, top0 = y0 + 92, bot0 = y0 + hh - 48, cy = (top0 + bot0) / 2, ax0 = rx0 + 96, ax1 = rx0 + rw - 104, Rx = (ax1 - ax0) / 2 - 16, Ry = (bot0 - top0) / 2 - 22;
      c.strokeStyle = '#cfd8d2'; c.lineWidth = 3; c.beginPath(); c.moveTo(ax0, cy); c.lineTo(ax1, cy); c.moveTo(cx, top0); c.lineTo(cx, bot0); c.stroke();
      c.fillStyle = '#4b5f53'; c.font = '700 18px ' + F; c.textAlign = 'center';
      c.fillText('Audace', cx, top0 - 10); c.fillText('Tradition', cx, bot0 + 26);
      c.textAlign = 'left'; c.fillText('Raison', rx0 + 26, cy + 6); c.textAlign = 'right'; c.fillText('Émotion', rx0 + rw - 26, cy + 6); c.textAlign = 'left';
      var dx = cx + px * Rx, dy = cy - py * Ry;
      c.fillStyle = 'rgba(255,140,66,.3)'; c.beginPath(); c.arc(dx, dy, 26, 0, 7); c.fill();
      c.fillStyle = '#1f5135'; c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.arc(dx, dy, 14, 0, 7); c.fill(); c.stroke();
      // cartouche angle mort, caché
      var y1 = y0 + hh + 22, ah = 214;
      c.fillStyle = '#FFEEDF'; rr(c, M, y1, IW, ah, 32); c.fill();
      c.fillStyle = '#E8701F'; c.font = '700 24px ' + F; c.fillText('MON ANGLE MORT', M + 34, y1 + 56);
      // cadenas
      var lx = M + IW - 76, ly = y1 + 34;
      c.strokeStyle = '#E8701F'; c.lineWidth = 6; c.beginPath(); c.arc(lx + 20, ly + 22, 14, Math.PI, 0); c.stroke();
      c.fillStyle = '#E8701F'; rr(c, lx, ly + 20, 40, 32, 7); c.fill();
      c.fillStyle = '#f6c7a3';
      [[IW - 160, 0], [IW - 300, 40]].forEach(function(b){ rr(c, M + 34, y1 + 84 + b[1], b[0], 22, 11); c.fill(); });
      c.fillStyle = '#0f2a1c'; c.font = '600 26px ' + F; c.fillText('Caché. Faites le test pour découvrir le vôtre.', M + 34, y1 + 186);
      // conclusion
      var y2 = y1 + ah + 22, bh = 1350 - M - y2;
      c.fillStyle = '#0f2a1c'; rr(c, M, y2, IW, bh, 32); c.fill();
      c.fillStyle = '#fff'; c.font = '800 46px ' + F; c.textAlign = 'center';
      c.fillText('Et votre entreprise, elle serait qui ?', W / 2, y2 + bh / 2 - 30);
      var pw = 760, ph = 64, pxl = (W - pw) / 2, pyl = y2 + bh / 2 + 6;
      c.fillStyle = '#FF8C42'; rr(c, pxl, pyl, pw, ph, 32); c.fill();
      c.fillStyle = '#fff'; c.font = '700 28px ' + F; c.fillText('Le test en 2 minutes → startemconsulting.com/test', W / 2, pyl + 42);
      c.textAlign = 'left';
    };
    var img = new Image();
    var ready = document.fonts && document.fonts.load ? Promise.all([document.fonts.load("800 112px 'Outfit'"), document.fonts.load("700 30px 'Outfit'")]).catch(function(){}) : Promise.resolve();
    img.onload = function(){ ready.then(function(){ go(img); }); };
    img.onerror = function(){ ready.then(function(){ go(null); }); };
    img.src = '/images/logo-vert.png';
  }

  function result(){
    var sx = 0, sy = 0, mx = 0, my = 0;
    Q.forEach(function(q, i){
      var o = q[1][answers[i]]; sx += o[1]; sy += o[2];
      mx += Math.max.apply(null, q[1].map(function(z){ return Math.abs(z[1]); }));
      my += Math.max.apply(null, q[1].map(function(z){ return Math.abs(z[2]); }));
    });
    var x = Math.max(-1, Math.min(1, sx / mx * 1.6)), y = Math.max(-1, Math.min(1, sy / my * 1.6));
    var k = profile(x, y), p = P[k];
    try{ if(history.pushState) history.pushState({qz: k}, '', '/test/resultat/' + k); }catch(e){}
    var strength = Math.hypot(x, y);
    bar.style.width = '100%';
    count.textContent = 'Votre résultat';
    root.classList.add('done');
    full(false);
    stage.innerHTML = '';

    var r = el('div', 'qz-res');
    var head = el('div', 'qz-rhead');
    var txt = el('div');
    txt.appendChild(el('p', 'label', 'Votre entreprise est…'));
    var h = el('h2', 'qz-name', p.n); h.tabIndex = -1;
    txt.appendChild(h);
    txt.appendChild(el('p', 'qz-slogan', p.s));
    txt.appendChild(el('p', 'qz-portrait', p.p));
    txt.appendChild(el('p', 'qz-meter', k === 'cameleon' ? 'Personnalité encore floue' : (strength > 0.7 ? 'Personnalité très affirmée' : 'Personnalité bien présente')));
    head.appendChild(txt);
    var m = el('div', 'qz-map'); m.innerHTML = map(x, y);
    head.appendChild(m);
    r.appendChild(head);

    var grid = el('div', 'qz-grid');
    var f = el('div', 'qz-card'); f.appendChild(el('h3', null, 'Vos forces'));
    var ul = el('ul'); p.f.forEach(function(t){ ul.appendChild(el('li', null, t)); }); f.appendChild(ul);
    grid.appendChild(f);
    var a = el('div', 'qz-card qz-warn'); a.appendChild(el('h3', null, 'Votre angle mort')); a.appendChild(el('p', null, p.a));
    grid.appendChild(a);
    r.appendChild(grid);

    var tips = el('div', 'qz-tips');
    tips.appendChild(el('h3', null, '3 conseils pour votre profil'));
    var ol = el('ol');
    p.c.forEach(function(t){ ol.appendChild(el('li', null, t)); });
    var lock = el('li', 'qz-lock');
    lock.appendChild(el('b', null, 'Le levier n°1 : ' + p.l));
    lock.appendChild(el('span', 'qz-blur', 'Ce conseil dépend de votre situation précise : vos clients, votre concurrence et ce que vous montrez aujourd’hui.'));
    ol.appendChild(lock);
    tips.appendChild(ol);
    r.appendChild(tips);

    var cta = el('div', 'qz-cta');
    cta.appendChild(el('p', 'qz-cta-t', 'Votre levier n°1, je vous l’explique en 20 minutes.'));
    cta.appendChild(el('p', null, 'Un échange gratuit et sans engagement pour regarder votre communication avec les yeux de votre profil.'));
    var acts = el('div', 'actions');
    var go = el('a', 'btn', 'Réserver mes 20 minutes avec Sélim');
    go.href = 'https://cal.com/startemconsulting/20min?notes=' + encodeURIComponent('Mon profil au test : ' + p.n); go.target = '_blank'; go.rel = 'noopener';
    acts.appendChild(go);
    cta.appendChild(acts);
    r.appendChild(cta);

    // Profil complet par e-mail
    var pm = el('form', 'qz-mail'); pm.noValidate = true;
    pm.innerHTML = '<div class="qz-mail-h"><span class="qz-mail-ic" aria-hidden="true">✉️</span><div><p class="qz-mail-t"></p><p class="qz-mail-s"></p></div></div>'
      + '<div class="qz-mail-f"><label><span>Prénom</span><input name="prenom" autocomplete="given-name" maxlength="40"></label>'
      + '<label><span>E-mail</span><input name="email" type="email" autocomplete="email" required maxlength="120"></label>'
      + '<input name="site" class="qz-hp" tabindex="-1" autocomplete="off" aria-hidden="true">'
      + '<button class="btn" type="submit">Recevoir mon profil</button></div>'
      + '<label class="qz-mail-c"><input type="checkbox" name="ok"><span></span></label><p class="qz-mail-msg" role="status"></p>';
    pm.querySelector('.qz-mail-t').textContent = nb('Recevez votre profil complet par e-mail');
    pm.querySelector('.qz-mail-s').textContent = nb('Portrait détaillé, forces, angle mort, 5 actions concrètes et un exemple à suivre. Gratuit, en un seul envoi.');
    pm.querySelector('.qz-mail-c span').innerHTML = 'J’accepte que Startem Consulting utilise mon prénom et mon e-mail pour m’envoyer ce profil, et me recontacter au sujet de ma communication. <a href="/privacy">Confidentialité</a>';
    pm.addEventListener('submit', function(ev){
      ev.preventDefault();
      var msg = pm.querySelector('.qz-mail-msg'), btn = pm.querySelector('button');
      var em = pm.email.value.trim(), pr = pm.prenom.value.trim();
      msg.className = 'qz-mail-msg err';
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){ msg.textContent = 'Vérifiez votre adresse e-mail.'; pm.email.focus(); return; }
      if(!pm.ok.checked){ msg.textContent = 'Cochez la case pour que je puisse vous l’envoyer.'; return; }
      btn.disabled = true; btn.textContent = 'Envoi…'; msg.textContent = '';
      fetch('/api/profil', {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify({prenom: pr, email: em, k: k, x: x, y: y, consent: true, site: pm.site.value})})
        .then(function(res){ return res.json().catch(function(){ return {ok: false}; }); })
        .then(function(d){
          if(!d.ok) throw d;
          pm.classList.add('sent');
          msg.className = 'qz-mail-msg ok';
          msg.textContent = nb('C’est parti ! Votre profil arrive dans votre boîte mail d’ici une minute. Pensez à vérifier les indésirables.');
          try{ fetch('https://api.web3forms.com/submit', {method: 'POST', headers: {'content-type': 'application/json', accept: 'application/json'}, body: JSON.stringify({access_key: 'f8072f93-924f-4828-a6fc-4bc4bf0a5aa2', subject: 'Profil envoyé : ' + (pr || em) + ' – ' + p.n, from_name: 'Site Startem Consulting', replyto: em, 'Prénom': pr, 'E-mail': em, 'Profil': p.n, 'Origine': 'Test de personnalité de marque'})}); }catch(e){}
        })
        .catch(function(){
          btn.disabled = false; btn.textContent = 'Recevoir mon profil';
          msg.textContent = 'L’envoi n’a pas fonctionné. Réessayez dans un instant.';
        });
    });
    r.appendChild(pm);

    var url = location.origin + '/test/' + k;
    var post = 'J’ai fait le test « Si votre entreprise était une personne… » de Startem Consulting.\n\n'
      + 'Verdict : mon entreprise est ' + p.n + '. ' + p.t + '\n\n'
      + 'Mon angle mort ? ' + p.m.charAt(0).toUpperCase() + p.m.slice(1) + '. Ça pique, mais c’est assez juste.\n\n'
      + '10 questions, 2 minutes. Et la vôtre, elle serait qui ?\n'
      + '→ ' + url + '\n\n#communication #marque #entrepreneuriat';

    var sh = el('div', 'qz-sharebox');
    sh.appendChild(el('h3', null, 'Partagez votre profil sur LinkedIn'));
    var cols = el('div', 'qz-sharecols');
    var cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1350; cv.className = 'qz-cardimg';
    cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Votre carte de profil : ' + p.n);
    cols.appendChild(cv);
    var right = el('div', 'qz-sharetxt');
    var ta = document.createElement('textarea'); ta.value = post; ta.rows = 11; ta.setAttribute('aria-label', 'Texte du post LinkedIn');
    right.appendChild(ta);
    var btns = el('div', 'qz-sbtns');
    var li = el('a', 'btn qz-li', 'Publier sur LinkedIn');
    li.target = '_blank'; li.rel = 'noopener';
    li.href = 'https://www.linkedin.com/feed/?shareActive=true&text=' + encodeURIComponent(post);
    li.addEventListener('click', function(){ li.href = 'https://www.linkedin.com/feed/?shareActive=true&text=' + encodeURIComponent(ta.value); if(navigator.clipboard) navigator.clipboard.writeText(ta.value).catch(function(){}); });
    btns.appendChild(li);
    var dl = el('button', 'qz-sbtn', 'Télécharger ma carte'); dl.type = 'button';
    dl.addEventListener('click', function(){ var a = document.createElement('a'); a.download = 'mon-profil-startem-' + k + '.png'; a.href = cv.toDataURL('image/png'); document.body.appendChild(a); a.click(); a.remove(); });
    btns.appendChild(dl);
    var cp = el('button', 'qz-sbtn', 'Copier le texte'); cp.type = 'button';
    cp.addEventListener('click', function(){ (navigator.clipboard ? navigator.clipboard.writeText(ta.value) : Promise.reject()).then(function(){ cp.textContent = 'Texte copié'; }, function(){ ta.select(); }); });
    btns.appendChild(cp);
    right.appendChild(btns);
    right.appendChild(el('p', 'qz-tip', 'Astuce : téléchargez votre carte et ajoutez-la en image à votre post, il sera beaucoup plus vu.'));
    cols.appendChild(right);
    sh.appendChild(cols);
    r.appendChild(sh);
    drawCard(cv, p, x, y, k === 'cameleon' ? 'Personnalité encore floue' : (strength > 0.7 ? 'Personnalité très affirmée' : 'Personnalité bien présente'));

    var again = el('button', 'qz-sbtn qz-again', 'Refaire le test'); again.type = 'button';
    again.addEventListener('click', start);
    var ag = el('div', 'qz-share'); ag.appendChild(again);
    r.appendChild(ag);

    stage.appendChild(r);
    h.focus({preventScroll: true});
    root.scrollIntoView({behavior: 'smooth', block: 'start'});
  }

  root.querySelector('.qz-start').addEventListener('click', start);
})();
