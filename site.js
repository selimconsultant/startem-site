(function(){
  document.documentElement.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Header: shadow once the page is scrolled
  var header = document.querySelector('.header');
  // On small screens: hide the header when scrolling down, show it again when scrolling up
  var small = window.matchMedia('(max-width: 900px)');
  var lastY = window.scrollY, ticking = false;
  function onScroll(){
    if(!header) return;
    var y = Math.max(0, window.scrollY);
    header.classList.toggle('scrolled', y > 10);
    var hide = small.matches && y > 120 && y > lastY + 4;
    var show = !small.matches || y < 120 || y < lastY - 4 || (window.innerHeight + y >= document.documentElement.scrollHeight - 30);
    if(hide){ closeMenu(); header.classList.add('hdr-hide'); document.body.classList.add('hdr-hidden'); }
    else if(show){ header.classList.remove('hdr-hide'); document.body.classList.remove('hdr-hidden'); }
    if(Math.abs(y - lastY) > 4) lastY = y;
  }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  // Mobile menu
  var mbtn = document.querySelector('.menu-btn');
  function closeMenu(){ if(!header) return; header.classList.remove('open'); if(mbtn){ mbtn.setAttribute('aria-expanded','false'); mbtn.setAttribute('aria-label','Ouvrir le menu'); } }
  if(mbtn){
    mbtn.addEventListener('click', function(){
      var open = !header.classList.contains('open');
      header.classList.toggle('open', open);
      mbtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      mbtn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeMenu(); });
    header.querySelectorAll('.nav a').forEach(function(a){ a.addEventListener('click', closeMenu); });
  }

  // Need finder on the home page
  document.querySelectorAll('[data-finder]').forEach(function(f){
    var res = f.querySelector('.fres');
    f.querySelectorAll('button').forEach(function(b){
      b.addEventListener('click', function(){
        f.querySelectorAll('button').forEach(function(x){ x.setAttribute('aria-checked','false'); });
        b.setAttribute('aria-checked','true');
        res.classList.remove('pop'); void res.offsetWidth; res.classList.add('pop');
        res.href = '/services#' + b.dataset.k;
        res.querySelector('b').textContent = b.dataset.t;
        res.querySelector('.fd').textContent = b.dataset.d;
      });
    });
  });

  // Reveal blocks as they scroll into view
  if(!reduce && 'IntersectionObserver' in window){
    var sel = '.ab-three>div,.tl li,.vision,.sec .h2,.sec .lead,.row,.step,.acard,.svc,.pr,.xp>div,.gal figure,.contact-big a,.cta h2,.cta p,.quote,.prose';
    var els = document.querySelectorAll(sel);
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {rootMargin:'0px 0px -8% 0px', threshold:.12});
    els.forEach(function(el){
      var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.setProperty('--d', Math.min(sib, 5) * 90 + 'ms');
      el.classList.add('rv'); io.observe(el);
    });
    // Method line fills as steps arrive
    var steps = document.querySelector('.steps');
    if(steps){ new IntersectionObserver(function(en, o){ if(en[0].isIntersecting){ steps.classList.add('go'); o.disconnect(); } }, {threshold:.4}).observe(steps); }
  } else {
    var s = document.querySelector('.steps'); if(s) s.classList.add('go');
  }

  // Pillar cards tilt toward the cursor
  if(fine && !reduce){
    document.querySelectorAll('.row').forEach(function(c){
      c.addEventListener('mousemove', function(e){
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left)/r.width - .5, y = (e.clientY - r.top)/r.height - .5;
        c.style.transform = 'perspective(800px) rotateY(' + (x*10) + 'deg) rotateX(' + (-y*10) + 'deg) translateY(-6px)';
        c.style.setProperty('--mx', (x+.5)*100 + '%'); c.style.setProperty('--my', (y+.5)*100 + '%');
      });
      c.addEventListener('mouseleave', function(){ c.style.transform = ''; });
    });
  }

  // Lightbox for project gallery
  var lb = document.querySelector('.lb');
  if(lb && lb.showModal){
    document.querySelectorAll('.gal figure').forEach(function(f){
      f.tabIndex = 0;
      function open(){ var i = f.querySelector('img'); lb.querySelector('img').src = i.src; lb.querySelector('img').alt = i.alt; lb.querySelector('p').textContent = f.querySelector('figcaption').textContent; lb.showModal(); }
      f.addEventListener('click', open);
      f.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(); } });
    });
    lb.querySelector('.lb-x').addEventListener('click', function(){ lb.close(); });
    lb.addEventListener('click', function(e){ if(e.target === lb) lb.close(); });
  }

  // Tabs on the services page
  document.querySelectorAll('[data-tabs]').forEach(function(t){
    var bs = t.querySelectorAll('[role=tab]'), ps = t.querySelectorAll('[role=tabpanel]');
    function sel(n, focus){
      bs.forEach(function(b, i){ b.setAttribute('aria-selected', i === n ? 'true' : 'false'); b.tabIndex = i === n ? 0 : -1; });
      ps.forEach(function(p, i){ p.classList.toggle('on', i === n); });
      if(focus) bs[n].focus();
    }
    bs.forEach(function(b, i){
      b.addEventListener('click', function(){ sel(i); });
      b.addEventListener('keydown', function(e){
        if(e.key === 'ArrowRight'){ e.preventDefault(); sel((i + 1) % bs.length, true); }
        if(e.key === 'ArrowLeft'){ e.preventDefault(); sel((i - 1 + bs.length) % bs.length, true); }
      });
    });
    sel(0); t.classList.add('ready');
  });

  // Highlight the pillar being read
  var spies = document.querySelectorAll('[data-spy]');
  if(spies.length && 'IntersectionObserver' in window){
    var so = new IntersectionObserver(function(en){
      en.forEach(function(e){ if(e.isIntersecting){ spies.forEach(function(a){ a.classList.toggle('on', a.dataset.spy === e.target.id); }); } });
    }, {rootMargin:'-40% 0px -55% 0px'});
    spies.forEach(function(a){ var el = document.getElementById(a.dataset.spy); if(el) so.observe(el); });
  }

  // Expandable service items: definition + example
  document.querySelectorAll('.xb').forEach(function(b){
    b.addEventListener('click', function(){
      var li = b.parentElement, open = !li.classList.contains('open');
      li.classList.toggle('open', open); b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  // Interactive method (4 temps): click, arrows, gentle autoplay until the visitor interacts
  document.querySelectorAll('[data-meth]').forEach(function(m){
    var bs = m.querySelectorAll('.step'), ps = m.querySelectorAll('.mpanel'), steps = m.querySelector('.steps'), cnt = m.querySelector('.mcount');
    var cur = 0, timer = null, n = bs.length, ctrl = m.querySelector('.mctrl');
    var phone = window.matchMedia('(max-width: 560px)');
    phone.addEventListener && phone.addEventListener('change', function(){ go(cur); });
    function go(i, focus){
      cur = (i + n) % n;
      bs.forEach(function(b, k){ b.setAttribute('aria-selected', k === cur ? 'true' : 'false'); b.tabIndex = k === cur ? 0 : -1; b.classList.toggle('done', k < cur); });
      ps.forEach(function(p, k){ p.classList.toggle('on', k === cur); });
      // On phones the detail opens right under the tapped step (accordion)
      if(phone.matches){ steps.insertBefore(ps[cur], bs[cur].nextSibling); }
      else if(ps[0].parentNode === steps){ ps.forEach(function(p){ m.insertBefore(p, ctrl); }); }
      var segs = m.querySelectorAll('.mbar span');
      segs.forEach(function(sg, k){ sg.classList.toggle('done', k < cur); sg.classList.remove('cur'); });
      if(segs[cur]){ void segs[cur].offsetWidth; segs[cur].classList.add('cur'); }
      if(cnt) cnt.textContent = (cur + 1) + ' / ' + n;
      if(focus) bs[cur].focus();
    }
    var bar = m.querySelector('.mbar');
    function stop(){ if(timer){ clearInterval(timer); timer = null; } if(bar) bar.classList.remove('auto'); }
    bs.forEach(function(b, k){
      b.addEventListener('click', function(){
        stop();
        // On phones, tapping the open step closes it
        if(phone.matches && k === cur && b.getAttribute('aria-selected') === 'true'){ b.setAttribute('aria-selected', 'false'); ps[cur].classList.remove('on'); return; }
        go(k);
        if(phone.matches){ var r = b.getBoundingClientRect(); if(r.top < 70 || r.top > window.innerHeight * .5){ window.scrollTo({top: window.scrollY + r.top - 90, behavior: reduce ? 'auto' : 'smooth'}); } }
      });
      b.addEventListener('keydown', function(e){
        if(e.key === 'ArrowRight'){ e.preventDefault(); stop(); go(cur + 1, true); }
        if(e.key === 'ArrowLeft'){ e.preventDefault(); stop(); go(cur - 1, true); }
      });
    });
    m.querySelector('.mnext').addEventListener('click', function(){ stop(); go(cur + 1); });
    m.querySelector('.mprev').addEventListener('click', function(){ stop(); go(cur - 1); });
    go(0);
    // On phones every step starts closed: the visitor opens the one they want
    if(phone.matches){ bs.forEach(function(b){ b.setAttribute('aria-selected', 'false'); b.classList.remove('done'); }); ps.forEach(function(p){ p.classList.remove('on'); }); }
    if(!reduce && !phone.matches && 'IntersectionObserver' in window){
      new IntersectionObserver(function(en, o){
        if(en[0].isIntersecting){ o.disconnect(); if(bar) bar.classList.add('auto'); go(cur); timer = setInterval(function(){ go(cur + 1); }, 4500); }
      }, {threshold:.5}).observe(m);
      m.addEventListener('mouseenter', stop); m.addEventListener('focusin', stop);
    }
  });

  // Filter articles by theme
  var fl = document.querySelector('.filters');
  if(fl){
    var cardsEl = document.querySelectorAll('[data-cards] .acard'), nores = document.querySelector('.nores');
    fl.querySelectorAll('button').forEach(function(b){
      b.addEventListener('click', function(){
        fl.querySelectorAll('button').forEach(function(x){ x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        var f = b.dataset.f, shown = 0;
        cardsEl.forEach(function(c){ var ok = f === 'all' || (' ' + c.dataset.themes + ' ').indexOf(' ' + f + ' ') > -1; c.classList.toggle('hide', !ok); if(ok) shown++; });
        if(nores) nores.hidden = shown > 0;
      });
    });
  }

  // Legal pages: expand / collapse all
  document.querySelectorAll('[data-accall]').forEach(function(b){
    var ds = document.querySelectorAll('details.acc');
    function sync(){ var all = [].every.call(ds, function(d){ return d.open; }); b.textContent = all ? 'Tout replier' : 'Tout déplier'; }
    b.addEventListener('click', function(){ var all = [].every.call(ds, function(d){ return d.open; }); ds.forEach(function(d){ d.open = !all; }); sync(); });
    ds.forEach(function(d){ d.addEventListener('toggle', sync); }); sync();
  });

  // Playful contact form (fill-in-the-sentence)
  document.querySelectorAll('[data-cform]').forEach(function(f){
    var pick = {}, groups = f.querySelectorAll('.cf-chips'), bar = f.querySelector('.cf-bar i'), pct = f.querySelector('.cf-pct'), err = f.querySelector('.cf-err');
    groups.forEach(function(g){
      g.querySelectorAll('button').forEach(function(b){
        b.addEventListener('click', function(){
          g.querySelectorAll('button').forEach(function(x){ x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
          pick[g.dataset.name] = b.dataset.v || b.textContent; g.classList.add('done'); prog();
        });
      });
    });
    function val(n){ return (f.elements[n].value || '').trim(); }
    function okMail(){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val('email')); }
    function prog(){
      var n = (val('nom') ? 1 : 0) + (pick.structure ? 1 : 0) + (pick.besoin ? 1 : 0) + (pick.quand ? 1 : 0) + (okMail() ? 1 : 0);
      var p = Math.round(n / 5 * 100); bar.style.width = p + '%'; pct.textContent = p === 100 ? 'Prêt à partir !' : 'Votre message est prêt à ' + p + ' %';
      var st = {nom: !!val('nom'), structure: !!pick.structure, besoin: !!pick.besoin, quand: !!pick.quand, email: okMail()};
      f.querySelectorAll('.cf-s[data-step]').forEach(function(x){ x.classList.toggle('ok', !!st[x.dataset.step]); });
      f.classList.toggle('ready', p === 100);
    }
    ['nom', 'email'].forEach(function(n){ f.elements[n].addEventListener('input', function(){ this.classList.toggle('done', n === 'email' ? okMail() : !!val(n)); prog(); }); });
    f.addEventListener('submit', function(e){
      e.preventDefault(); err.hidden = true;
      if(f.elements.botcheck.checked) return;
      var miss = [];
      if(!val('nom')) miss.push('votre prénom');
      if(!pick.structure || !pick.besoin || !pick.quand) miss.push('les choix de la phrase');
      if(!okMail()) miss.push('un e-mail valide');
      if(miss.length){ err.textContent = 'Il manque ' + miss.join(', ') + '.'; err.hidden = false; return; }
      var txt = 'Bonjour Sélim, je m’appelle ' + val('nom') + '. Je dirige ' + pick.structure + ' et j’aimerais ' + pick.besoin + ', pour ' + pick.quand + '. Vous pouvez me répondre à ' + val('email') + '.' + (val('message') ? '\n\n' + val('message') : '');
      var key = f.dataset.key, btn = f.querySelector('[type=submit]');
      function done(){ f.querySelectorAll('.cf-s,.cf-more,.cf-go,.cf-k').forEach(function(x){ x.hidden = true; }); f.querySelector('.cf-ok').hidden = false; f.classList.add('sent'); }
      if(!key){ f.querySelector('.cf-ok').innerHTML = '<b>Votre messagerie s’ouvre avec le message prêt.</b><span>Il ne reste qu’à cliquer sur Envoyer. Je vous réponds sous 24 heures.</span>'; location.href = 'mailto:' + f.dataset.mail + '?subject=' + encodeURIComponent('Prise de contact – ' + val('nom')) + '&body=' + encodeURIComponent(txt); done(); return; }
      btn.disabled = true;
      // copie dans Brevo, indépendante de l’e-mail
      fetch('/api/contact', {method:'POST', keepalive:true, headers:{'Content-Type':'application/json'}, body: JSON.stringify({source:'contact', prenom:val('nom'), email:val('email'), structure:pick.structure, besoin:pick.besoin, quand:pick.quand})}).catch(function(){});
      fetch('https://api.web3forms.com/submit', {method:'POST', headers:{'Content-Type':'application/json', Accept:'application/json'}, body: JSON.stringify({access_key:key, subject:'Nouveau contact : ' + val('nom') + ' – ' + pick.besoin + ' (' + pick.structure + ')', from_name:'Site Startem Consulting', replyto:val('email'), 'Prénom':val('nom'), 'E-mail':val('email'), 'Structure':pick.structure, 'Besoin':pick.besoin, 'Échéance':pick.quand, 'Message libre':val('message') || '(aucun)', 'Phrase complète':txt.split('\n\n')[0]})})
        .then(function(r){ return r.json(); }).then(function(j){ if(j.success){ done(); } else { throw 0; } })
        .catch(function(){ btn.disabled = false; err.innerHTML = 'Oups, l’envoi n’a pas fonctionné. Écrivez-moi directement : <a href="mailto:' + f.dataset.mail + '">' + f.dataset.mail + '</a>'; err.hidden = false; });
    });
  });
})();

/* ===== Version smartphone « application » ===== */
(function(){
  var buzz = function(){ if(navigator.vibrate) try{ navigator.vibrate(8); }catch(e){} };
  // onglet actif
  var path = location.pathname.replace(/\.html$/,'').replace(/\/$/,'').replace(/^\/index$/,'') || '/';
  document.querySelectorAll('.apptabs .at').forEach(function(a){
    var keys = (a.getAttribute('data-at')||'').split(' ');
    var on = keys.some(function(k){ return k === '/' ? path === '/' : (path === k || path.indexOf(k + '/') === 0); });
    a.classList.toggle('on', on);
    if(on && a.tagName === 'A') a.setAttribute('aria-current','page');
    a.addEventListener('click', buzz);
  });
  // feuilles du bas
  var scrim = document.querySelector('.ascrim'), openS = null;
  function openSheet(s){ if(!s) return; openS = s; s.hidden = false; scrim.hidden = false; requestAnimationFrame(function(){ s.classList.add('on'); scrim.classList.add('on'); }); document.body.classList.add('sheet-open'); buzz(); }
  function closeSheet(){ if(!openS) return; openS.classList.remove('on'); scrim.classList.remove('on'); document.body.classList.remove('sheet-open'); openS = null; }
  document.querySelectorAll('[data-sheet]').forEach(function(b){ b.addEventListener('click', function(){ openSheet(document.getElementById('sheet-' + b.getAttribute('data-sheet'))); }); });
  if(scrim) scrim.addEventListener('click', closeSheet);
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ closeSheet(); if(window.closeStory) window.closeStory(); } });
  function attachDrag(s){
    var y0 = null;
    s.addEventListener('touchstart', function(e){ y0 = s.scrollTop > 0 ? null : e.touches[0].clientY; }, {passive:true});
    s.addEventListener('touchmove', function(e){ if(y0 === null) return; var d = e.touches[0].clientY - y0; if(d > 0){ s.style.transition = 'none'; s.style.transform = 'translateY(' + d + 'px)'; } }, {passive:true});
    s.addEventListener('touchend', function(e){ if(y0 === null) return; var d = e.changedTouches[0].clientY - y0; s.style.transition = ''; s.style.transform = ''; if(d > 90) closeSheet(); y0 = null; });
  }
  document.querySelectorAll('.asheet').forEach(attachDrag);
  // points sous les carrousels
  var nudge = ('IntersectionObserver' in window) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? new IntersectionObserver(function(en){ en.forEach(function(e){ if(!e.isIntersecting) return; nudge.unobserve(e.target); var r = e.target; if(r.scrollLeft > 5) return; setTimeout(function(){ r.style.scrollSnapType = 'none'; r.scrollBy({left: 70, behavior: 'smooth'}); setTimeout(function(){ r.scrollTo({left: 0, behavior: 'smooth'}); setTimeout(function(){ r.style.scrollSnapType = ''; }, 600); }, 550); }, 400); }); }, {threshold: .6}) : null;
  // Accueil téléphone : main de cartes qu'on distribue puis qu'on feuillette du doigt
  (function(){
    var h = document.querySelector('.p-home .stories');
    if(!h || !window.matchMedia('(max-width: 900px)').matches) return;
    var cs = [].slice.call(h.querySelectorAll('.sto')).filter(function(c){ return c.getAttribute('data-story') !== 'test'; });
    setTimeout(wave, 1000);
    function lift(c){ cs.forEach(function(x){ x.classList.toggle('up', x === c); }); }
    function wave(){ if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; cs.forEach(function(c, i){ setTimeout(function(){ lift(c); }, i * 160); }); setTimeout(function(){ lift(null); }, cs.length * 160 + 120); }
    var x0 = null, y0 = 0, lock = null, cur = null, slid = false;
    h.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; lock = null; slid = false; }, {passive:true});
    h.addEventListener('touchmove', function(e){ if(x0 === null) return; var t = e.touches[0], dx = t.clientX - x0, dy = t.clientY - y0;
      if(lock === null && Math.abs(dx) + Math.abs(dy) > 6) lock = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if(lock !== 'x') return; e.preventDefault(); slid = true;
      var c = null; cs.forEach(function(x){ var r = x.getBoundingClientRect(); if(t.clientX >= r.left && t.clientX <= r.right) c = x; });
      if(c && c !== cur){ cur = c; lift(c); buzz(); } }, {passive:false});
    h.addEventListener('touchend', function(){ x0 = null; if(slid){ var c = cur; setTimeout(function(){ if(cur === c){ lift(null); cur = null; } }, 900); } });
    h.addEventListener('click', function(e){ if(slid){ e.preventDefault(); e.stopPropagation(); slid = false; } }, true);
  })();
  // Accueil téléphone : les 4 piliers en paquet de cartes qu'on tire en les faisant glisser
  (function(){
    var r = document.querySelector('.p-home .rows');
    if(!r || !window.matchMedia('(max-width: 900px)').matches) return;
    r.classList.add('deck');
    var cards = [].slice.call(r.children), n = cards.length, order = cards.map(function(c, i){ return i; }), busy = false, moved = false;
    var dots = document.createElement('div'); dots.className = 'rdots'; dots.setAttribute('aria-hidden','true');
    for(var i = 0; i < n; i++) dots.appendChild(document.createElement('i'));
    var hint = document.createElement('p'); hint.className = 'deck-hint'; hint.innerHTML = '<span aria-hidden="true">👆</span> Faites glisser la carte pour tirer la suivante';
    r.after(dots); dots.after(hint);
    function lay(){ order.forEach(function(ci, pos){ var c = cards[ci]; c.style.transition = ''; c.style.transform = ''; c.setAttribute('data-pos', Math.min(pos, 3)); c.setAttribute('aria-hidden', pos ? 'true' : 'false'); c.tabIndex = pos ? -1 : 0; }); dots.querySelectorAll('i').forEach(function(d, j){ d.classList.toggle('on', j === order[0]); }); }
    function draw(dir){ if(busy) return; busy = true; hint.classList.add('done'); buzz(); var c = cards[order[0]];
      c.style.transition = 'transform .38s cubic-bezier(.3,.7,.4,1), opacity .38s'; c.style.transform = 'translate(' + (dir * 130) + '%,-20px) rotate(' + (dir * 22) + 'deg)'; c.style.opacity = '0';
      setTimeout(function(){ order.push(order.shift()); c.style.transition = 'none'; c.style.opacity = ''; lay(); busy = false; }, 380); }
    var x0 = null, y0 = 0, dx = 0, lock = null;
    r.addEventListener('touchstart', function(e){ if(busy) return; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = 0; lock = null; moved = false; }, {passive:true});
    r.addEventListener('touchmove', function(e){ if(x0 === null) return; dx = e.touches[0].clientX - x0; var dy = e.touches[0].clientY - y0;
      if(lock === null && Math.abs(dx) + Math.abs(dy) > 8) lock = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if(lock !== 'x') return; e.preventDefault(); moved = true; var c = cards[order[0]]; c.style.transition = 'none'; c.style.transform = 'translateX(' + dx + 'px) rotate(' + (dx / 14) + 'deg)'; }, {passive:false});
    r.addEventListener('touchend', function(){ if(x0 === null) return; x0 = null; if(lock !== 'x') return; if(Math.abs(dx) > 70) draw(dx > 0 ? 1 : -1); else lay(); });
    r.addEventListener('click', function(e){ if(moved){ e.preventDefault(); moved = false; } }, true);
    lay();
    if(nudge && 'IntersectionObserver' in window){ var io = new IntersectionObserver(function(en){ if(!en[0].isIntersecting) return; io.disconnect(); setTimeout(function(){ var c = cards[order[0]]; c.classList.add('peek'); setTimeout(function(){ c.classList.remove('peek'); }, 1300); }, 500); }, {threshold: .6}); io.observe(r); }
  })();
  document.querySelectorAll('.p-home .rows, .p-home .cards, .tq, .p-about .ab-three').forEach(function(r){
    if(!window.matchMedia('(max-width: 900px)').matches || r.closest('.p-insp') || r.classList.contains('deck')) return;
    if(nudge) nudge.observe(r);
    var n = r.children.length, dots = document.createElement('div'); dots.className = 'rdots'; dots.setAttribute('aria-hidden','true');
    for(var i = 0; i < n; i++){ var d = document.createElement('i'); if(!i) d.className = 'on'; dots.appendChild(d); }
    r.after(dots);
    r.addEventListener('scroll', function(){ var w = r.children[0].offsetWidth + 12, k = Math.min(n - 1, Math.round(r.scrollLeft / w)); if(r.scrollLeft + r.clientWidth >= r.scrollWidth - 4) k = n - 1; dots.querySelectorAll('i').forEach(function(d, j){ d.classList.toggle('on', j === k); }); }, {passive:true});
  });
  // Services en mode application : un pilier à la fois, fiches qui montent du bas
  (function(){
    if(!document.body.classList.contains('p-services') || !window.matchMedia('(max-width: 900px)').matches) return;
    var svcs = [].slice.call(document.querySelectorAll('.svc')), links = [].slice.call(document.querySelectorAll('.svcnav a'));
    if(!svcs.length) return;
    document.body.classList.add('svc-app');
    var nav = document.querySelector('.svcnav'), cur = 0;
    // grille des 4 piliers, tous visibles
    var SHORT = ['Diagnostic', 'Plan de com', 'Accompagnement', 'Intervention ciblée'];
    var grid = document.createElement('div'); grid.className = 'pgrid'; grid.setAttribute('role','tablist'); grid.setAttribute('aria-label','Les 4 piliers');
    svcs.forEach(function(sv, k){
      var b = document.createElement('button'); b.type = 'button'; b.className = 'pg'; b.setAttribute('role','tab');
      b.innerHTML = '<span class="pn">0' + (k + 1) + '</span><span class="pl">' + (SHORT[k] || sv.querySelector('h2').textContent) + '</span><span class="pc" aria-hidden="true">✓</span>';
      b.addEventListener('click', function(){ show(k, k > cur ? 1 : -1, true); });
      grid.appendChild(b);
    });
    var hint = document.createElement('p'); hint.className = 'pg-hint'; hint.textContent = 'Choisissez un pilier :';
    var gw = document.createElement('div'); gw.className = 'wrap pgw'; gw.appendChild(hint); gw.appendChild(grid); if(nav) nav.before(gw);
    var gbs = grid.querySelectorAll('.pg');
    // rubriques en tuiles, toutes visibles
    var ICO = ['👥', '📦', '💡', '🎯'];
    document.querySelectorAll('.svc .tablist button').forEach(function(b, i){ var k = [].indexOf.call(b.parentElement.children, b); b.insertAdjacentHTML('afterbegin', '<span class="ti" aria-hidden="true">' + (ICO[k] || '•') + '</span>'); b.addEventListener('click', buzz); });
    document.querySelectorAll('.svc .xb').forEach(function(b){ b.insertAdjacentHTML('beforeend', '<span class="xgo" aria-hidden="true">Voir</span>'); });
    svcs.forEach(function(sv, i){
      var nx = svcs[(i + 1) % svcs.length], h = nx.querySelector('h2').textContent, n = nx.querySelector('.svc-head .n').textContent;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'svc-next';
      b.innerHTML = '<small>' + (i + 1 < svcs.length ? 'Pilier suivant' : 'Revenir au premier pilier') + '</small><b><span>' + n + '</span>' + h + '</b><i aria-hidden="true">→</i>';
      b.addEventListener('click', function(){ show(i + 1, 1); });
      sv.appendChild(b);
    });
    function show(i, dir, fromGrid){
      i = (i + svcs.length) % svcs.length; if(i === cur && dir) {} 
      svcs.forEach(function(sv, k){ sv.classList.toggle('on', k === i); sv.classList.remove('in-l','in-r'); });
      if(dir){ void svcs[i].offsetWidth; svcs[i].classList.add(dir > 0 ? 'in-r' : 'in-l'); }
      gbs.forEach(function(g, k){ g.classList.toggle('on', k === i); g.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
      if(dir && !fromGrid){ var top = grid.getBoundingClientRect().top + window.scrollY - 80; if(window.scrollY > top) window.scrollTo({top: top, behavior: 'smooth'}); }
      cur = i; buzz();
      if(dir) history.replaceState(null, '', '#' + svcs[i].id);
    }
    
    var start = Math.max(0, svcs.findIndex(function(sv){ return '#' + sv.id === location.hash; }));
    show(start, 0);
    // glisser pour changer de pilier
    var x0 = null, y0 = 0;
    svcs.forEach(function(sv){
      sv.addEventListener('touchstart', function(e){ if(e.target.closest('.tablist')) { x0 = null; return; } x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, {passive:true});
      sv.addEventListener('touchend', function(e){ if(x0 === null) return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if(Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) show(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); }, {passive:true});
    });
    // fiche détaillée
    var sh = document.createElement('div'); sh.className = 'asheet svc-sheet'; sh.id = 'sheet-svc'; sh.hidden = true; sh.setAttribute('role','dialog'); sh.setAttribute('aria-modal','true');
    document.body.appendChild(sh);
    attachDrag(sh);
    document.querySelectorAll('.xb').forEach(function(b){
      b.addEventListener('click', function(e){
        e.stopImmediatePropagation();
        var li = b.parentElement, sv = b.closest('.svc'), tab = b.closest('.tabpanel');
        var k = tab ? (tab.querySelector('h4') || {}).textContent : '';
        sh.innerHTML = '<div class="grab"></div><p class="sk">' + sv.querySelector('h2').textContent + ' · ' + k + '</p><p class="st">' + b.querySelector('.xt').innerHTML + '</p>' + li.querySelector('.xd > div').innerHTML + '<button type="button" class="btn svc-ok">Fermer</button>';
        sh.querySelector('.svc-ok').addEventListener('click', closeSheet);
        sh.setAttribute('aria-label', b.querySelector('.xt').textContent);
        sh.scrollTop = 0; openSheet(sh);
      }, true);
    });
  })();
  // Articles : un article à la une, barre de lecture
  (function(){
    if(!window.matchMedia('(max-width: 900px)').matches) return;
    var cards = document.querySelector('.p-insp [data-cards]');
    function feat(){ if(!cards) return; var f = null; cards.querySelectorAll('.acard').forEach(function(c){ c.classList.remove('feat'); if(!f && c.offsetParent !== null) f = c; }); if(f) f.classList.add('feat'); }
    if(cards){ feat(); document.querySelectorAll('.filters button').forEach(function(b){ b.addEventListener('click', function(){ setTimeout(function(){ feat(); cards.classList.remove('swap'); void cards.offsetWidth; cards.classList.add('swap'); var t = cards.getBoundingClientRect().top + window.scrollY - 130; if(window.scrollY > t) window.scrollTo({top: t, behavior: 'smooth'}); }, 0); buzz(); }); }); }
    var art = document.querySelector('main.article');
    if(art){ var bar = document.createElement('div'); bar.className = 'rprog'; bar.setAttribute('aria-hidden','true'); document.body.appendChild(bar);
      var upd = function(){ var r = art.getBoundingClientRect(), t = art.offsetHeight - window.innerHeight; bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, -r.top / (t > 0 ? t : 1))) + ')'; };
      window.addEventListener('scroll', upd, {passive:true}); upd(); }
  })();
  // stories
  var dataEl = document.getElementById('story-data'); if(!dataEl) { window.closeStory = function(){}; return; }
  var DATA = JSON.parse(dataEl.textContent), DUR = 5200, cur = null, idx = 0, timer = null;
  var v = document.createElement('div'); v.className = 'sview'; v.setAttribute('role','dialog'); v.setAttribute('aria-modal','true');
  v.innerHTML = '<div class="bars"></div><div class="hd"><span class="av"><img src="/images/logo-vert.png" alt=""></span><span class="tt"></span><button class="x" type="button" aria-label="Fermer"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="bd"></div>';
  document.body.appendChild(v);
  function esc(t){ var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
  function show(){
    var s = cur[1][idx], bars = v.querySelectorAll('.bars i');
    bars.forEach(function(b, j){ b.style.transition = 'none'; b.style.width = j < idx ? '100%' : '0'; });
    var ext = s.b && /^https?:/.test(s.b[1]);
    v.querySelector('.bd').innerHTML = '<div class="stl"></div><div class="str"></div><p class="k">' + esc(s.k) + '</p><h2>' + esc(s.h) + '</h2><p>' + esc(s.p) + '</p>' + (s.q ? '<p class="q">' + esc(s.q) + '</p>' : '') + (s.b ? '<a class="btn" href="' + s.b[1] + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(s.b[0]) + '</a>' : '');
    v.querySelector('.stl').onclick = function(){ idx = Math.max(0, idx - 1); show(); };
    v.querySelector('.str').onclick = next;
    var bar = bars[idx]; requestAnimationFrame(function(){ requestAnimationFrame(function(){ bar.style.transition = 'width ' + DUR + 'ms linear'; bar.style.width = '100%'; }); });
    clearTimeout(timer); timer = setTimeout(next, DUR);
  }
  function next(){ if(idx < cur[1].length - 1){ idx++; show(); } else closeStory(); }
  function closeStory(){ clearTimeout(timer); v.classList.remove('on'); document.body.classList.remove('sheet-open'); }
  window.closeStory = closeStory;
  v.querySelector('.x').onclick = closeStory;
  document.querySelectorAll('.sto').forEach(function(b){
    b.addEventListener('click', function(){
      var k = b.getAttribute('data-story'); cur = DATA[k]; idx = 0;
      v.querySelector('.tt').textContent = cur[0];
      v.querySelector('.bars').innerHTML = cur[1].map(function(){ return '<span><i></i></span>'; }).join('');
      v.classList.add('on'); document.body.classList.add('sheet-open'); b.classList.add('seen'); buzz(); show();
    });
  });
})();

/* ===== Guides gratuits : prénom + e-mail, puis liens ===== */
(function(){
  document.querySelectorAll('[data-gform]').forEach(function(f){
    var err = f.querySelector('.cf-err');
    function val(n){ return (f.elements[n].value || '').trim(); }
    function show(){ f.querySelector('.gf-in').hidden = true; f.querySelector('.gf-ok').hidden = false; document.querySelectorAll('[data-gdl]').forEach(function(a){ a.hidden = false; }); var g = document.querySelector('.gd-grid'); if(g) g.scrollIntoView({behavior:'smooth', block:'start'}); }
    f.addEventListener('submit', function(e){
      e.preventDefault(); err.hidden = true;
      if(f.elements.botcheck.checked) return;
      var miss = [];
      if(!val('nom')) miss.push('votre prénom');
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val('email'))) miss.push('un e-mail valide');
      if(!f.elements.ok.checked) miss.push('votre accord (case à cocher)');
      if(miss.length){ err.textContent = 'Il manque ' + miss.join(', ') + '.'; err.hidden = false; return; }
      var btn = f.querySelector('[type=submit]'); btn.disabled = true;
      // copie dans Brevo, indépendante de l’e-mail
      fetch('/api/contact', {method:'POST', keepalive:true, headers:{'Content-Type':'application/json'}, body: JSON.stringify({source:'guides', prenom:val('nom'), email:val('email'), consent:true})}).catch(function(){});
      fetch('https://api.web3forms.com/submit', {method:'POST', headers:{'Content-Type':'application/json', Accept:'application/json'}, body: JSON.stringify({access_key:f.dataset.key, subject:'Guides gratuits téléchargés : ' + val('nom'), from_name:'Site Startem Consulting', replyto:val('email'), 'Prénom':val('nom'), 'E-mail':val('email'), 'Accord':'Oui, accepte d’être recontacté au sujet des guides'})})
        .catch(function(){}).then(show);
    });
  });
})();

/* Guides : bouton fixe sur téléphone, caché quand le formulaire est visible */
(function(){
  var s = document.querySelector('[data-gsticky]'), f = document.getElementById('recevoir');
  if(!s || !f || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function(en){ s.classList.toggle('off', en[0].isIntersecting || f.classList.contains('done')); }).observe(f);
  f.addEventListener('submit', function(){ setTimeout(function(){ if(!f.querySelector('.gf-ok').hidden){ f.classList.add('done'); s.classList.add('off'); } }, 1500); });
})();
// Fond « aurore discrète » sur ordinateur : halos qui dérivent et halo qui suit la souris
(function(){
  if(!window.matchMedia('(min-width: 901px)').matches) return;
  var a = document.createElement('div'); a.className = 'aurora'; a.setAttribute('aria-hidden','true');
  a.innerHTML = '<span></span><span></span><span></span><b></b>';
  document.body.prepend(a);
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var b = a.querySelector('b'), tx = innerWidth * .7, ty = 260, x = tx, y = ty, run = false;
  function loop(){ x += (tx - x) * .05; y += (ty - y) * .05; b.style.transform = 'translate(' + x + 'px,' + y + 'px)'; if(Math.abs(tx - x) + Math.abs(ty - y) > .5) requestAnimationFrame(loop); else run = false; }
  addEventListener('pointermove', function(e){ tx = e.clientX; ty = e.clientY; if(!run){ run = true; requestAnimationFrame(loop); } }, {passive:true});
  loop();
})();
