(function () {
  'use strict';

  var BASE = 'https://item.rakuten.co.jp/babuuu/';
  var ITEMS = {
    drift:   { name: 'スマバギ4WDドリフト フレックス', role: 'ベビーカー', price: 43780,  img: 'img/drift-cut.jpg',   url: BASE + 'bgoods-00393/' },
    pact:    { name: 'パクト プロ',                   role: 'ベビーカー', price: 24798,  img: 'img/pact-cut.jpg',    url: BASE + 'bgoods-00320/' },
    versiti: { name: 'バーシティ＋シブリングシート',   role: '2人乗りベビーカー', price: 107800, img: 'img/versiti-cut.jpg', url: BASE + 'bgoods-00435/' },
    arc:     { name: 'アイ・アーク360',              role: 'チャイルドシート', price: 47799,  img: 'img/arc-cut.jpg',     url: BASE + 'bgoods-00233/?variantId=bgoods-00233-3' },
    grow:    { name: 'アイ・ピボット グロウ',          role: 'チャイルドシート', price: 44800,  img: 'img/grow-cut.jpg',    url: BASE + 'bgoods-00494/' },
    avana:   { name: 'アイ・アバーナ',                role: '上のお子さまのシート', price: 26280,  img: 'img/avana-cut.jpg',   url: BASE + 'bgoods-00279/' }
  };

  var WHY = {
    drift: '向きを変えずに横へ寄せられるドリフト機能と両対面で、お店の中や混んだ場所でも押しやすい1台です。',
    pact: '6.3kgで幅47cm。新生児から4歳ごろまで使えて、たたんで電車や車にもすっと持ち込めます。',
    versiti: '2人乗りでも縦に並ぶので、通路やエレベーターで幅をとりません。シートを外せば1人乗りにも。',
    arc: '360°回転で、ドア側に向けて正面から乗せ降ろし。ドア側の衝撃に備えるパネルと、日差しをよけるキャノピー付きです。',
    grow: '回転式のまま、新生児から10歳ごろまで。買い替えなしで長く使えます。',
    avana: '上のお子さまには、15か月から12歳ごろまで使えるジュニアシートを。'
  };

  var answers = {};
  var result = document.getElementById('result');

  function yen(n) { return n.toLocaleString('ja-JP'); }

  /* 探しているもの・家族・重視することから、おすすめの単品を選ぶ */
  function pick(a) {
    var list = [];
    if (a.kind !== 'seat') {
      if (a.family === 'two') list.push('versiti');
      else list.push(a.want === 'turn' ? 'drift' : 'pact');
    }
    if (a.kind !== 'stroller') {
      list.push(a.want === 'long' ? 'grow' : 'arc');
      if (a.family === 'two') list.push('avana');
    }
    return list;
  }

  function card(key) {
    var it = ITEMS[key];
    return '<a class="rc" href="' + it.url + '">' +
      '<span class="rc__ph"><img src="' + it.img + '" alt=""></span>' +
      '<span class="rc__body">' +
      '<span class="ri__role">' + it.role + 'なら</span>' +
      '<span class="ri__name">' + it.name.split(/(?<=＋)| /).map(function (w) { return '<span>' + w + '</span>'; }).join(' ') + '</span>' +
      '<span class="rc__why">' + WHY[key] + '</span>' +
      '<span class="ri__price">' + yen(it.price) + '<small>円（税込・送料無料）</small></span>' +
      '<span class="ri__go">商品ページを見る</span></span></a>';
  }

  function render() {
    if (!answers.kind || !answers.family || !answers.want) return;
    var list = pick(answers);
    result.classList.remove('is-in');
    void result.offsetWidth;
    result.innerHTML =
      '<p class="pre">あなたにおすすめ</p>' +
      '<div class="result__list">' + list.map(card).join('') + '</div>' +
      '<button type="button" class="reset">もう一度診断する</button>';
    result.classList.add('is-in');
  }

  var STROLLERS = ['drift', 'pact', 'versiti'];
  var SEATS = ['arc', 'grow', 'avana'];
  var cands = document.querySelectorAll('.cd');

  /* 答えに合わせて、候補の6台をしぼって見せる */
  function narrow() {
    var keep = STROLLERS.concat(SEATS);
    if (answers.kind === 'stroller') keep = STROLLERS.slice();
    if (answers.kind === 'seat') keep = SEATS.slice();
    if (answers.family === 'one') keep = keep.filter(function (k) { return k !== 'versiti' && k !== 'avana'; });
    if (answers.family === 'two') keep = keep.filter(function (k) { return k !== 'drift' && k !== 'pact'; });
    if (answers.kind && answers.family && answers.want) keep = pick(answers);
    cands.forEach(function (c) {
      var on = keep.indexOf(c.getAttribute('data-k')) !== -1;
      c.classList.toggle('is-out', !on);
      c.classList.toggle('is-pick', on && keep.length < 4);
    });
  }

  var shown = false;

  var WAIT = result.innerHTML;

  /* 答えをすべて消して、診断の最初に戻る */
  function reset() {
    answers = {};
    shown = false;
    document.querySelectorAll('.q button').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
    result.classList.remove('is-in');
    result.innerHTML = WAIT;
    narrow();
    document.getElementById('shindan').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  result.addEventListener('click', function (e) {
    if (e.target.closest('.reset')) reset();
  });

  document.querySelectorAll('.q').forEach(function (q) {
    var key = q.getAttribute('data-q');
    var buttons = q.querySelectorAll('button');
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        buttons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        answers[key] = b.getAttribute('data-v');
        narrow();
        render();
        if (!shown && answers.kind && answers.family && answers.want) {
          shown = true;
          setTimeout(function () { result.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 250);
        }
      });
    });
  });
})();
