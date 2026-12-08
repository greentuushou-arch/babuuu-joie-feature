(function () {
  'use strict';

  var BASE = 'https://item.rakuten.co.jp/babuuu/';
  var ITEMS = {
    drift:   { name: 'スマバギ4WDドリフト フレックス', role: 'ベビーカー', price: 43780,  img: 'img/drift-cut.jpg',   url: BASE + 'bgoods-00393/' },
    pact:    { name: 'パクト プロ',                   role: 'ベビーカー', price: 24798,  img: 'img/pact-cut.jpg',    url: BASE + 'bgoods-00320/' },
    versiti: { name: 'バーシティ＋シブリングシート',   role: '2人乗りベビーカー', price: 107800, img: 'img/versiti-cut.jpg', url: BASE + 'bgoods-00435/' },
    pivot:   { name: 'アイ・ピボット 360',            role: 'チャイルドシート', price: 39780,  img: 'img/pivot-cut.jpg',   url: BASE + 'bgoods-00512/' },
    grow:    { name: 'アイ・ピボット グロウ',          role: 'チャイルドシート', price: 44800,  img: 'img/grow-cut.jpg',    url: BASE + 'bgoods-00494/' },
    avana:   { name: 'アイ・アバーナ',                role: '上の子のシート', price: 26280,  img: 'img/avana-cut.jpg',   url: BASE + 'bgoods-00279/' }
  };

  var WHY_STROLLER = {
    turn: '横にスライドできるドリフト機能と両対面で、お店の中や混んだ場所でも押しやすい1台です。',
    light: '6.3kgで幅47cm。たたんでトランクや電車にすっと持ち込めます。',
    long: '新生児から4歳ごろ、体重22kgまで使えて、収納バッグとレインカバーも付いています。'
  };

  var answers = {};
  var result = document.getElementById('result');

  function yen(n) { return n.toLocaleString('ja-JP'); }

  function pick(a) {
    var seat = a.want === 'long' ? 'grow' : 'pivot';
    if (a.family === 'two') {
      return {
        title: '2人いっしょに、の組み合わせ',
        why: '縦型の2人乗りは通路やエレベーターでも幅をとりません。下の子は回転式のチャイルドシート、上の子はジュニアシートで乗せ降ろしをラクに。',
        set: ['versiti', seat, 'avana']
      };
    }
    var stroller = a.want === 'turn' ? 'drift' : 'pact';
    var title = {
      turn: '押しやすさ重視の組み合わせ',
      light: '軽さ・コンパクト重視の組み合わせ',
      long: '長く使える組み合わせ'
    }[a.want];
    var why = WHY_STROLLER[a.want];
    why += a.move === 'car'
      ? 'チャイルドシートは毎日使うから、回転式で乗せ降ろしをラクに。'
      : '車に乗る日は少なくても、帰省や送迎で乗せ降ろしがラクな回転式が安心です。';
    if (seat === 'grow') why += 'グロウなら10歳ごろまで買い替えなしで使えます。';
    return { title: title, why: why, set: [stroller, seat] };
  }

  function card(key) {
    var it = ITEMS[key];
    return '<a class="ri" href="' + it.url + '">' +
      '<span class="ri__role">' + it.role + '</span>' +
      '<img src="' + it.img + '" alt="">' +
      '<span class="ri__name">' + it.name.split(/(?<=＋)| /).map(function (w) { return '<span>' + w + '</span>'; }).join(' ') + '</span>' +
      '<span class="ri__price">' + yen(it.price) + '<small>円</small></span>' +
      '<span class="ri__go">商品ページを見る</span></a>';
  }

  function render() {
    if (!answers.family || !answers.move || !answers.want) return;
    var r = pick(answers);
    var total = r.set.reduce(function (sum, k) { return sum + ITEMS[k].price; }, 0);
    var plus = r.set.length === 3
      ? '<p class="result__plus">上の子がまだチャイルドシートを使っている場合はアイ・アバーナを外してご検討ください。</p>'
      : '';
    result.classList.remove('is-in');
    void result.offsetWidth;
    result.innerHTML =
      '<p class="pre">あなたにおすすめ</p>' +
      '<p class="result__name">' + r.title + '</p>' +
      '<p class="result__why">' + r.why + '</p>' +
      '<div class="result__set' + (r.set.length === 3 ? ' is3' : '') + '">' + r.set.map(card).join('') + '</div>' +
      '<p class="result__total">' + r.set.length + '点そろえて<b>' + yen(total) + '</b>円（税込・送料無料）</p>' + plus;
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
