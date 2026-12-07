(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bar = document.getElementById('progress');
  function progress() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ')';
  }
  progress();
  window.addEventListener('scroll', progress, { passive: true });
  window.addEventListener('resize', progress);
  if (reduce) return;

  /* scroll reveal: only elements below the fold at load start hidden, so the first screen is always complete */
  if ('IntersectionObserver' in window) {
    var sel = '.head, .card, .sectors li, .steps li, .score .row, .prize, .note, .register';
    var vh = window.innerHeight;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        io.unobserve(el);
        el.classList.add('in');
        var bi = el.querySelector && el.querySelector('.bar i');
        if (bi && bi.dataset.w) bi.style.width = bi.dataset.w;
        var d = parseFloat(el.style.getPropertyValue('--d')) || 0;
        setTimeout(function () { el.classList.remove('reveal', 'pre', 'in'); }, (d + 1.1) * 1000);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll(sel).forEach(function (el) {
      el.classList.add('reveal');
      if (el.getBoundingClientRect().top > vh * 0.95) {
        var sibs = el.parentElement ? Array.prototype.filter.call(el.parentElement.children, function (c) { return c.matches(sel); }) : [el];
        var i = sibs.indexOf(el);
        el.style.setProperty('--d', Math.min(i * 0.09, 0.5) + 's');
        el.classList.add('pre');
        var bi = el.querySelector('.bar i');
        if (bi) { bi.dataset.w = bi.style.width; bi.style.width = '0'; }
        io.observe(el);
      } else {
        el.classList.remove('reveal');
      }
    });
  }

  /* coin tilt and ring parallax following the pointer */
  var stage = document.querySelector('.stage'), coin = document.querySelector('.coin');
  if (stage && coin) {
    stage.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      coin.style.transform = 'rotateY(' + (x * 34) + 'deg) rotateX(' + (-y * 34) + 'deg) scale(1.05)';
      stage.style.setProperty('--px', x.toFixed(3));
      stage.style.setProperty('--py', y.toFixed(3));
    });
    stage.addEventListener('pointerleave', function () {
      coin.style.transform = '';
      stage.style.setProperty('--px', 0);
      stage.style.setProperty('--py', 0);
    });
  }

  /* soft gold spotlight that follows the pointer on cards */
  document.querySelectorAll('.sectors li, .card, .score .row, .steps li').forEach(function (el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
})();
