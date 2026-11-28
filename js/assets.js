// 이미지 주소 (힉스필드 생성 이미지) + 시트 자르기 도우미
const CDN = 'https://d8j0ntlcm91z4.cloudfront.net/user_3HkufuIQ0LzvCpCYgsc09ytCEkR/';
const u = (f) => CDN + f + '.png';

const IMG = {
  title: u('hf_20261127_132028_62964dc2-1601-437e-a139-784fe0524399'),
  logo: u('hf_20261127_132213_ca9844b5-14b8-4bc1-b5bf-5916b6e0bdc7'),
  face: {
    jia: u('hf_20261127_111153_c2052786-4622-4b44-84f8-9099e0bdfe06'),
    jian: u('hf_20261127_110546_cfd3fa93-c60b-4284-942a-cb2ad1d8918d'),
    dad: u('hf_20261127_131824_8e60e424-1e2e-4387-ade3-4997fe41438d'),
    mom: u('hf_20261127_131818_6ace956f-1e71-48d0-80b5-6d9cdffb266d'),
  },
  body: {
    jia: u('hf_20261127_133212_f8aa7089-a0ad-4fa8-857b-b3f1c8562820'),
    jian: u('hf_20261127_133213_4b727bb1-17cb-4db1-9beb-b3115f99d6b7'),
    dad: u('hf_20261127_133213_26214cdc-bd15-4b65-9bbe-768a24d23c93'),
    mom: u('hf_20261127_133214_68f7ce26-dc9b-485e-b225-402cf282ef7a'),
  },
  // 2x2: 0 기쁨, 1 놀람, 2 아쉬움/다독임, 3 응원/코인 주기
  expr: {
    jia: u('hf_20261127_132758_d35173cf-e8dc-4d99-ba01-878412cedbd0'),
    jian: u('hf_20261127_132757_3da48d69-074d-45c0-b541-6d9d4c4f4bab'),
    dad: u('hf_20261127_132759_aadae5e7-b3f7-4a51-b1bc-8716c18aaf48'),
    mom: u('hf_20261127_132759_aa0945a7-c243-4a3f-a2a3-d799eee3d80b'),
  },
  sheet: {
    forest: u('hf_20261127_133107_54af2102-a198-4124-9e61-647fd9f606fd'),
    ocean: u('hf_20261127_133113_f3bb1430-26ee-4135-8b40-da35fc4f3468'),
    farm: u('hf_20261127_133111_9d2fb108-20a2-42ee-91ef-6d57d41e25a4'),
    safari: u('hf_20261127_133114_5d4ad824-e093-40e1-ab73-fd0c8547f326'),
    dino: u('hf_20261127_133108_e8fe96a2-ce78-4c6d-959d-583150d279f3'),
    rare: u('hf_20261127_133108_86a89310-c3dc-425d-be4b-502819760f0a'),
    legend: u('hf_20261127_133107_28eba2e5-f1d7-4bef-a2c6-859fa4e42861'),
    family: u('hf_20261127_133108_f1c7e97c-64dc-4cdb-8344-7ad484b66212'),
    capsule: u('hf_20261127_133106_bb1bbfbb-088b-473d-a0ce-b305f8b9b124'),
    icons: u('hf_20261127_133108_ee2af686-7a48-4c82-b550-bfd8c51a6bd5'),
    subjects: u('hf_20261127_133112_1984f1f0-0da5-45e9-a8d7-6c34eb30dfe5'),
  },
  machine: {
    crane: u('hf_20261127_133155_cc6bf714-d252-490e-a97f-1d7326b8d1a4'),
    gacha: u('hf_20261127_133154_0c83eb5a-cd26-48c8-ab59-bc7160134c6c'),
    string: u('hf_20261127_133155_4e82dc90-a0f4-4b1c-a257-2a1ce88b74bc'),
    boss: u('hf_20261127_133155_00f02a95-61d1-41e8-a88e-1cf989411ea4'),
  },
  bg: {
    lobby: u('hf_20261127_133154_ae8c4f49-c54b-43dc-b202-8e4395941215'),
    bank: u('hf_20261127_133155_697af219-37c9-46b0-9dd7-9e84be02d836'),
    shelf: u('hf_20261127_133157_1e3b5ad2-b5f8-45fd-9079-da2fdf3f92a0'),
    exchange: u('hf_20261127_133759_ef2cbaac-9c1a-43bb-b8a7-a896256fef21'),
    book: u('hf_20261127_133156_a7d3c102-023b-4daf-a958-ff9e8646c0db'),
  },
  scene: {
    sss: u('hf_20261127_133156_eb2862e4-283d-477b-87ff-f26963b4f3c5'),
    allowance: u('hf_20261127_133154_cadac435-95b4-44f4-a449-6e9de983a8f2'),
  },
};

// 시트 칸 구성
const GRID = { doll: [3, 3], family: [2, 2], capsule: [3, 3], icons: [4, 3], subjects: [3, 2], expr: [2, 2] };

// 이미지 미리 불러오기 (실패한 주소는 이모지로 대체)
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
function preloadAll(timeoutMs) {
  const urls = [];
  const walk = (o) => Object.values(o).forEach((v) => (typeof v === 'string' ? urls.push(v) : walk(v)));
  walk(IMG);
  const all = Promise.all(urls.map(loadImg));
  return Promise.race([all, new Promise((r) => setTimeout(r, timeoutMs))]);
}

// DOM 요소에 시트의 한 칸을 배경으로 넣기
function cropInto(el, url, cols, rows, idx, fallback) {
  const c = idx % cols, r = Math.floor(idx / cols);
  el.classList.add('crop');
  if (FAILED.has(url)) {
    el.classList.add('noimg');
    el.style.backgroundImage = '';
    el.textContent = fallback || '';
    return el;
  }
  el.style.backgroundImage = `url("${url}")`;
  el.style.backgroundSize = `${cols * 100}% ${rows * 100}%`;
  el.style.backgroundPosition = `${cols > 1 ? (c / (cols - 1)) * 100 : 50}% ${rows > 1 ? (r / (rows - 1)) * 100 : 50}%`;
  return el;
}
function cropEl(url, cols, rows, idx, fallback, cls) {
  const el = document.createElement('div');
  if (cls) el.className = cls;
  return cropInto(el, url, cols, rows, idx, fallback);
}
function setBg(el, url) {
  if (!FAILED.has(url)) el.style.backgroundImage = `url("${url}")`;
}

// 캔버스에 시트의 한 칸 그리기 (흰 배경은 multiply로 지움)
function drawCell(ctx, url, cols, rows, idx, dx, dy, dw, dh, fallback, inset = 0.06) {
  if (imgOk(url)) {
    const img = IMGCACHE[url].img;
    const cw = img.naturalWidth / cols, ch = img.naturalHeight / rows;
    const c = idx % cols, r = Math.floor(idx / cols);
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.drawImage(img, c * cw + cw * inset, r * ch + ch * inset, cw * (1 - 2 * inset), ch * (1 - 2 * inset), dx, dy, dw, dh);
    ctx.restore();
  } else {
    ctx.save();
    ctx.font = `${Math.floor(dh * 0.8)}px serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(fallback || '🧸', dx + dw / 2, dy + dh / 2);
    ctx.restore();
  }
}
