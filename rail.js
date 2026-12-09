(function () {
  'use strict';

  var hasIO = 'IntersectionObserver' in window;

  /* スクロールで見出しやカードをふわっと出す */
  var targets = document.querySelectorAll('.h2, .flow__item, .qbox, .cands, .age__chart, .ph__it, .it, .closing__ph');
  targets.forEach(function (el, i) {
    el.setAttribute('data-rv', '');
    el.style.transitionDelay = (i % 3) * 90 + 'ms';
  });
  var rows = document.querySelectorAll('.age__row');

  if (!hasIO) {
    targets.forEach(function (el) { el.classList.add('is-in'); });
    rows.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    targets.forEach(function (el) { io.observe(el); });
    rows.forEach(function (el) { io.observe(el); });
  }

  /* 年齢の棒を順番に伸ばす */
  rows.forEach(function (el, i) {
    var bar = el.querySelector('.age__bar');
    if (bar) bar.style.setProperty('--dl', i * 90 + 'ms');
  });

  /* FVの英字はタップでもう一度動く */
  var words = document.querySelector('.fv__words');
  if (words) {
    words.addEventListener('click', function () {
      words.querySelectorAll('b').forEach(function (b) {
        b.style.animation = 'none';
        void b.offsetWidth;
        b.style.animation = '';
        b.style.animationDelay = '0s';
      });
    });
  }

  /* 左メニュー：いま見ている場所を示す */
  var links = document.querySelectorAll('[data-spy]');
  if (hasIO && links.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        links.forEach(function (a) { a.classList.toggle('is-on', a.getAttribute('data-spy') === id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) {
      var t = document.getElementById(a.getAttribute('data-spy'));
      if (t) spy.observe(t);
    });
  }

  /* スマホ：FVを過ぎたら下に診断ボタン。診断の中では隠す */
  var cta = document.querySelector('.float-cta');
  var fv = document.querySelector('.fv');
  var shindan = document.getElementById('shindan');
  if (cta && fv && shindan) {
    var update = function () {
      var y = window.scrollY;
      var past = y > fv.offsetTop + fv.offsetHeight - 200;
      var r = shindan.getBoundingClientRect();
      var inside = r.top < window.innerHeight && r.bottom > 0;
      cta.classList.toggle('is-on', past && !inside);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }
})();
