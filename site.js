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
    var show = !small.matches || y < 120 || y < lastY - 4;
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
        stop(); go(k);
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
})();
