(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Header: shadow once the page is scrolled
  var header = document.querySelector('.header');
  function onScroll(){ if(header) header.classList.toggle('scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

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
})();
