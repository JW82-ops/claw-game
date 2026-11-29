// 이미지 경로 (저장소 안 img 폴더, 인형은 배경을 지운 개별 이미지)
const IMG = {
  title: 'img/bg/title.webp',
  logo: 'img/ui/logo.webp',
  face: { jia: 'img/char/face-jia.webp', jian: 'img/char/face-jian.webp', dad: 'img/char/face-dad.webp', mom: 'img/char/face-mom.webp' },
  body: { jia: 'img/char/body-jia.webp', jian: 'img/char/body-jian.webp', dad: 'img/char/body-dad.webp', mom: 'img/char/body-mom.webp' },
  machine: { crane: 'img/machine/crane.webp', gacha: 'img/machine/gacha.webp', string: 'img/machine/string.webp', boss: 'img/machine/boss.webp' },
  bg: { lobby: 'img/bg/lobby.webp', bank: 'img/bg/bank.webp', shelf: 'img/bg/shelf.webp', exchange: 'img/bg/exchange.webp', book: 'img/bg/book.webp' },
  scene: { sss: 'img/bg/sss.webp', allowance: 'img/bg/allowance.webp' },
};
// 표정: 0 기쁨, 1 놀람, 2 아쉬움/다독임, 3 응원/코인 주기
const exprSrc = (who, i) => `img/char/expr-${who}-${i}.webp`;
const capsuleSrc = (i) => `img/ui/capsule-${i}.webp`;
const icoSrc = (n) => `img/ui/ico-${n}.webp`;
const ICO = (n, alt = '') => `<img class="ico" src="img/ui/ico-${n}.webp" alt="${alt}">`;
const subjSrc = (i) => `img/ui/subj-${i}.webp`;

const IMGCACHE = {};
const FAILED = new Set();
function loadImg(url) {
  if (IMGCACHE[url]) return IMGCACHE[url].p;
  const img = new Image();
  const p = new Promise((res) => {
    img.onload = () => res(true);
    img.onerror = () => { FAILED.add(url); res(false); };
  });
  img.src = url;
  IMGCACHE[url] = { img, p };
  return p;
}
function imgOk(url) {
  const c = IMGCACHE[url];
  return c && c.img.complete && c.img.naturalWidth > 0;
}
function preloadAll(extra, timeoutMs) {
  const urls = [...extra];
  const walk = (o) => Object.values(o).forEach((v) => (typeof v === 'string' ? urls.push(v) : walk(v)));
  walk(IMG);
  const all = Promise.all(urls.map(loadImg));
  return Promise.race([all, new Promise((r) => setTimeout(r, timeoutMs))]);
}

// <img> 만들기 (실패하면 이모지)
function imgEl(src, cls, fallback) {
  if (FAILED.has(src)) {
    const d = document.createElement('div');
    d.className = (cls || '') + ' noimg';
    d.textContent = fallback || '🧸';
    return d;
  }
  const im = document.createElement('img');
  im.src = src; im.alt = ''; im.draggable = false;
  if (cls) im.className = cls;
  im.onerror = () => { const d = imgEl.fallbackNode(cls, fallback); im.replaceWith(d); };
  return im;
}
imgEl.fallbackNode = (cls, fb) => { const d = document.createElement('div'); d.className = (cls || '') + ' noimg'; d.textContent = fb || '🧸'; return d; };

function setBg(el, url) {
  if (!FAILED.has(url)) el.style.backgroundImage = `url("${url}")`;
}

// 캔버스에 이미지 그리기 (실패 시 이모지)
function drawImg(ctx, url, dx, dy, dw, dh, fallback) {
  if (imgOk(url)) ctx.drawImage(IMGCACHE[url].img, dx, dy, dw, dh);
  else {
    ctx.save();
    ctx.font = `${Math.floor(dh * 0.8)}px serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(fallback || '🧸', dx + dw / 2, dy + dh / 2);
    ctx.restore();
  }
}
