(function () {
  'use strict';

  var BASE = 'https://item.rakuten.co.jp/babuuu/';
  var ITEMS = {
    drift:   { name: 'スマバギ4WDドリフト フレックス', role: 'ベビーカー', price: 43780,  img: 'img/drift-cut.jpg',   url: BASE + 'bgoods-00393/' },
    pact:    { name: 'パクト プロ',                   role: 'ベビーカー', price: 24798,  img: 'img/pact-cut.jpg',    url: BASE + 'bgoods-00320/' },
    versiti: { name: 'バーシティ＋シブリングシート',   role: '2人乗りベビーカー', price: 107800, img: 'img/versiti-cut.jpg', url: BASE + 'bgoods-00435/' },
    pivot:   { name: 'アイ・ピボット 360',            role: 'チャイルドシート', price: 39780,  img: 'img/pivot-cut.jpg',   url: BASE + 'bgoods-00512/' },
    grow:    { name: 'アイ・ピボット グロウ',          role: 'チャイルドシート', price: 44800,  img: 'img/grow-cut.jpg',    url: BASE + 'bgoods-00494/' },
    avana:   { name: 'アイ・アバーナ',                role: '上のお子さまのシート', price: 26280,  img: 'img/avana-cut.jpg',   url: BASE + 'bgoods-00279/' }
  };

  var WHY = {
    drift: '向きを変えずに横へ寄せられるドリフト機能と両対面で、お店の中や混んだ場所でも押しやすい1台です。',
    pact: '6.3kgで幅47cm。新生児から4歳ごろまで使えて、たたんで電車や車にもすっと持ち込めます。',
    versiti: '2人乗りでも縦に並ぶので、通路やエレベーターで幅をとりません。シートを外せば1人乗りにも。',
    pivot: '360°回転で、ドア側に向けて正面から乗せ降ろし。新生児から4歳ごろまでのスタンダードです。',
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
      list.push(a.want === 'long' ? 'grow' : 'pivot');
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
      '<div class="result__list">' + list.map(card).join('') + '</div>';
    result.classList.add('is-in');
  }

  document.querySelectorAll('.q').forEach(function (q) {
    var key = q.getAttribute('data-q');
    var buttons = q.querySelectorAll('button');
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        buttons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        answers[key] = b.getAttribute('data-v');
        render();
      });
    });
  });
})();
