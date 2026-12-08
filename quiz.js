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
    rebelle: {n: 'Le Rebelle', s: 'Vous bousculez les habitudes de votre secteur.',
      p: 'Votre entreprise ne fait rien comme les autres, et c’est voulu. On vous remarque, on parle de vous, et vos clients aiment l’idée de sortir du lot avec vous.',
      f: ['Vous êtes mémorable', 'Vous attirez les clients lassés du « comme d’habitude »'],
      a: 'Faire du bruit sans fidéliser. On vous découvre avec plaisir, mais on ne sait pas toujours pourquoi revenir.',
      c: ['Écrivez noir sur blanc ce contre quoi vous vous battez : c’est votre meilleur message.', 'Ajoutez une preuve rassurante à chaque prise de parole audacieuse (un avis, un chiffre, une garantie).'],
      l: 'Transformer votre audace en fidélité'},
    createur: {n: 'Le Créateur', s: 'Votre style se reconnaît au premier coup d’œil.',
      p: 'Vous avez du goût et une patte. Vos clients viennent autant pour ce que vous faites que pour la façon dont vous le faites.',
      f: ['Une identité forte et cohérente', 'Des clients qui deviennent fans'],
      a: 'Soigner la forme et oublier de dire clairement ce que vous vendez, à qui, et à quel prix d’effort.',
      c: ['Vérifiez qu’un inconnu comprend votre offre en 5 secondes sur votre site.', 'Racontez les coulisses : votre façon de créer est un contenu en soi.'],
      l: 'Rendre votre offre aussi claire que votre style'},
    bienveillant: {n: 'Le Bienveillant', s: 'Vous prenez soin des gens avant de leur vendre.',
      p: 'L’écoute et l’attention sont au cœur de votre entreprise. On se sent compris chez vous, et vos clients vous recommandent volontiers.',
      f: ['Une confiance très forte', 'Un bouche-à-oreille naturel'],
      a: 'Ne jamais oser parler de vos résultats. Par modestie, vous laissez des concurrents moins bons occuper le terrain.',
      c: ['Demandez à 3 clients un avis écrit cette semaine, et affichez-les.', 'Parlez des changements concrets que vous apportez, pas seulement de votre attention.'],
      l: 'Assumer vos résultats sans perdre votre douceur'},
    voisin: {n: 'Le Voisin', s: 'On vous connaît, on vous fait confiance, on revient.',
      p: 'Votre entreprise est proche, accessible et fidèle. Vos clients vous connaissent par votre prénom, et ils reviennent depuis des années.',
      f: ['Une clientèle fidèle', 'Une image chaleureuse et sincère'],
      a: 'Compter sur le bouche-à-oreille et oublier les nouveaux clients : un inconnu ne trouve rien qui lui dise pourquoi vous plutôt qu’un autre.',
      c: ['Mettez votre visage et votre histoire en avant, en ligne comme sur place.', 'Faites la liste de ce que vos clients fidèles disent de vous : c’est votre message.'],
      l: 'Faire venir de nouveaux clients sans perdre votre âme'},
    pilier: {n: 'Le Pilier', s: 'On vient chez vous parce qu’on sait que ce sera bien fait.',
      p: 'Sérieux, fiable, solide : votre entreprise rassure. Vous tenez vos promesses, et vos clients le savent.',
      f: ['Une réputation de sérieux', 'Des clients rassurés'],
      a: 'Devenir invisible à force d’être sérieux. On vous fait confiance, mais on vous oublie quand il s’agit de recommander quelqu’un.',
      c: ['Trouvez un détail qui vous rend unique et répétez-le partout.', 'Montrez votre savoir-faire en images : les coulisses rassurent et marquent les esprits.'],
      l: 'Rester rassurant tout en devenant mémorable'},
    expert: {n: 'L’Expert', s: 'Vous savez, et vous expliquez.',
      p: 'Votre force, c’est la maîtrise. On vient vous voir pour votre savoir, vos conseils et votre précision.',
      f: ['Une crédibilité forte', 'Des clients qui vous écoutent'],
      a: 'Parler technique à des clients qui veulent simplement être rassurés. Ce qui est évident pour vous ne l’est pas pour eux.',
      c: ['Relisez votre site comme un client débutant et chassez le jargon.', 'Partagez un conseil utile par semaine : votre expertise devient visible.'],
      l: 'Rendre votre expertise simple et désirable'},
    champion: {n: 'Le Champion', s: 'Vous visez la performance et vous le montrez.',
      p: 'Résultats, efficacité, exigence : votre entreprise avance vite et bien. Vos clients viennent chercher de la performance.',
      f: ['Des résultats concrets à montrer', 'Une image d’efficacité'],
      a: 'Paraître froid ou arrogant. À force de parler performance, on oublie les personnes derrière.',
      c: ['Montrez l’équipe et les clients derrière les chiffres.', 'Racontez un échec surmonté : cela rend votre réussite crédible et humaine.'],
      l: 'Ajouter de la chaleur à votre performance'},
    visionnaire: {n: 'Le Visionnaire', s: 'Vous voyez avant les autres où va votre métier.',
      p: 'Vous avez toujours un coup d’avance. Votre entreprise innove, anticipe et entraîne ses clients vers ce qui vient.',
      f: ['Une longueur d’avance', 'Une image moderne et inspirante'],
      a: 'Être trop en avance pour être compris. Vos clients ne voient pas toujours ce que votre nouveauté change pour eux, aujourd’hui.',
      c: ['Traduisez chaque innovation en bénéfice concret, en une phrase.', 'Prenez la parole sur l’avenir de votre secteur : vous êtes légitime pour le faire.'],
      l: 'Faire comprendre votre vision dès aujourd’hui'},
    cameleon: {n: 'Le Caméléon', s: 'Vous essayez de plaire à tout le monde.',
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

  function start(){
    answers = [];
    root.classList.add('playing');
    root.classList.remove('done');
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
    Q[i][1].forEach(function(o, k){
      var b = el('button', 'qz-opt');
      b.type = 'button';
      b.appendChild(el('span', 'qz-k', 'ABCD'.charAt(k)));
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
    var t = root.getBoundingClientRect().top;
    if(t < 0 || t > innerHeight * 0.5) root.scrollIntoView({behavior: 'smooth', block: 'start'});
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

  function result(){
    var sx = 0, sy = 0, mx = 0, my = 0;
    Q.forEach(function(q, i){
      var o = q[1][answers[i]]; sx += o[1]; sy += o[2];
      mx += Math.max.apply(null, q[1].map(function(z){ return Math.abs(z[1]); }));
      my += Math.max.apply(null, q[1].map(function(z){ return Math.abs(z[2]); }));
    });
    var x = Math.max(-1, Math.min(1, sx / mx * 1.6)), y = Math.max(-1, Math.min(1, sy / my * 1.6));
    var k = profile(x, y), p = P[k];
    var strength = Math.hypot(x, y);
    bar.style.width = '100%';
    count.textContent = 'Votre résultat';
    root.classList.add('done');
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
    go.href = root.getAttribute('data-mail') + encodeURIComponent('Mon profil : ' + p.n + ' – 20 minutes pour en parler');
    acts.appendChild(go);
    cta.appendChild(acts);
    r.appendChild(cta);

    var share = el('div', 'qz-share');
    share.appendChild(el('span', null, 'Partagez votre profil :'));
    var url = location.origin + '/test';
    var li = el('a', 'qz-sbtn', 'LinkedIn'); li.href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url); li.target = '_blank'; li.rel = 'noopener';
    share.appendChild(li);
    var cp = el('button', 'qz-sbtn', 'Copier le lien'); cp.type = 'button';
    cp.addEventListener('click', function(){
      var t = 'Mon entreprise est « ' + p.n + ' ». Et la vôtre ? ' + url;
      if(navigator.share){ navigator.share({title: 'Si votre entreprise était une personne…', text: t, url: url}).catch(function(){}); return; }
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function(){ cp.textContent = 'Lien copié'; }, function(){});
    });
    share.appendChild(cp);
    var again = el('button', 'qz-sbtn qz-again', 'Refaire le test'); again.type = 'button';
    again.addEventListener('click', start);
    share.appendChild(again);
    r.appendChild(share);

    stage.appendChild(r);
    h.focus({preventScroll: true});
    root.scrollIntoView({behavior: 'smooth', block: 'start'});
  }

  root.querySelector('.qz-start').addEventListener('click', start);
})();
