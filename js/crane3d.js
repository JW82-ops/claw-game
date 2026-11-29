// 3D 집게 크레인 (Three.js) — 앞·뒤·좌·우 이동, 시점 회전, 시간 제한
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const TL = new THREE.TextureLoader();
const TEX = {};
function tex(src) {
  if (!TEX[src]) { const t = TL.load(src); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; TEX[src] = t; }
  return TEX[src];
}
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
function emojiTex(e) {
  return canvasTex(256, 256, (g) => { g.font = '190px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(e, 128, 140); });
}

// 기계 크기 (안쪽)
const HX = 2.0, HZ = 1.5, TOP = 4.4;
const CHUTE = { x0: -HX, x1: -1.05, z0: 0.45, z1: HZ, cx: -1.55, cz: 1.0 };
const REST_Y = 3.75;

window.startCrane3D = function (stage, ctrl, opts = {}) {
  const boss = !!opts.boss;
  const p = me();
  const isJia = P === 'jia';
  const TIME = isJia ? 25 : 20;
  const pal = boss
    ? { frame: 0xffc93c, frame2: 0xfff1b8, base: 0xf3b23a, floor: '#fff3c9', floor2: '#ffe08a', claw: 0xf5c542, back1: '#ffe9a8', back2: '#ffb86b', name: '레전드 보스' }
    : { frame: 0xff8fbf, frame2: 0xffffff, base: 0x8fe3c8, floor: '#ffe6f2', floor2: '#e3f2ff', claw: 0xd5dbe8, back1: '#ffd6ec', back2: '#cfe9ff', name: '인형뽑기 대작전' };

  stage.innerHTML = `
    <div class="c3d">
      <canvas></canvas>
      <div class="c3d-top">
        <div class="timer"><div class="tnum">${TIME}</div><div class="tbar"><i></i></div></div>
        <button class="viewbtn">👀 옆에서 보기</button>
      </div>
      <div class="c3d-big"></div>
      <div class="c3d-msg"></div>
      <div class="c3d-help">화면을 옆으로 밀면 기계를 돌려 볼 수 있어요</div>
    </div>`;
  const wrap = stage.querySelector('.c3d'), canvas = wrap.querySelector('canvas');
  const elNum = wrap.querySelector('.tnum'), elBar = wrap.querySelector('.tbar i'), elTimer = wrap.querySelector('.timer');
  const elBig = wrap.querySelector('.c3d-big'), elMsg = wrap.querySelector('.c3d-msg'), btnView = wrap.querySelector('.viewbtn');
  const say = (t) => (elMsg.textContent = t);
  function big(t, ms = 900, cls = '') {
    elBig.textContent = t; elBig.className = 'c3d-big on ' + cls;
    clearTimeout(big._t); big._t = setTimeout(() => (elBig.className = 'c3d-big'), ms);
  }

  // ---------- 렌더러, 장면 ----------
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const bgT = tex(IMG.bg.lobby);
  scene.background = bgT;
  scene.backgroundIntensity = 0.85;
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  const cam = { yaw: 0, yawT: 0, r: 10.2, h: 5.6, look: new THREE.Vector3(0, 1.75, 0) };

  scene.add(new THREE.HemisphereLight(0xfff0f8, 0xbfd8ff, 1.5));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(3, 8, 6); scene.add(sun);
  const inner = new THREE.PointLight(boss ? 0xffd46b : 0xffc6e6, 6, 9, 1.5); inner.position.set(0, 3.9, 0.5); scene.add(inner);

  const M = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.45, metalness: 0.05 }, o));
  const add = (geo, mat, x, y, z, parent = scene) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; };

  // 바닥 (파스텔 체크)
  const floorT = canvasTex(512, 384, (g, w, h) => {
    for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) { g.fillStyle = (i + j) % 2 ? pal.floor : pal.floor2; g.fillRect(i * 64, j * 64, 64, 64); }
  });
  add(new THREE.PlaneGeometry(HX * 2, HZ * 2), M(0xffffff, { map: floorT }), 0, 0, 0).rotation.x = -Math.PI / 2;

  // 뒷벽 (별무늬 장식)
  const backT = canvasTex(512, 560, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, pal.back1); gr.addColorStop(1, pal.back2);
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.font = '40px serif'; g.textAlign = 'center';
    const marks = boss ? ['👑', '✨', '⭐', '💎'] : ['⭐', '💖', '✨', '🌈', '🍬'];
    for (let i = 0; i < 26; i++) { g.globalAlpha = 0.55; g.fillText(marks[i % marks.length], 30 + ((i * 97) % 460), 40 + ((i * 53) % 500)); }
    g.globalAlpha = 1; g.font = 'bold 54px Jua, sans-serif'; g.fillStyle = 'rgba(255,255,255,.85)';
    g.fillText(boss ? 'LEGEND' : 'LUCKY!', w / 2, h * 0.42);
  });
  add(new THREE.PlaneGeometry(HX * 2, TOP), M(0xffffff, { map: backT, roughness: 0.8 }), 0, TOP / 2, -HZ);

  // 유리 (옆, 앞)
  const glass = M(0xffffff, { transparent: true, opacity: 0.1, roughness: 0.05, metalness: 0.1, depthWrite: false, side: THREE.DoubleSide });
  add(new THREE.PlaneGeometry(HZ * 2, TOP), glass, -HX, TOP / 2, 0).rotation.y = Math.PI / 2;
  add(new THREE.PlaneGeometry(HZ * 2, TOP), glass, HX, TOP / 2, 0).rotation.y = Math.PI / 2;
  add(new THREE.PlaneGeometry(HX * 2, TOP), M(0xffffff, { transparent: true, opacity: 0.05, depthWrite: false }), 0, TOP / 2, HZ);
  const shine = M(0xffffff, { transparent: true, opacity: 0.16, depthWrite: false });
  [[-0.9, 0.18], [-0.55, 0.07], [1.2, 0.12]].forEach(([x, w]) => { const s = add(new THREE.PlaneGeometry(w, TOP * 0.9), shine, x, TOP / 2, HZ + 0.01); s.rotation.z = 0.35; });

  // 기둥, 받침대, 지붕
  const frameM = M(pal.frame, { roughness: 0.35 });
  [[-HX, -HZ], [HX, -HZ], [-HX, HZ], [HX, HZ]].forEach(([x, z]) => add(new RoundedBoxGeometry(0.26, TOP + 0.2, 0.26, 3, 0.08), frameM, x, TOP / 2, z));
  add(new RoundedBoxGeometry(HX * 2 + 0.7, 2.4, HZ * 2 + 0.7, 4, 0.18), M(pal.base, { roughness: 0.4 }), 0, -1.22, 0);
  add(new RoundedBoxGeometry(HX * 2 + 0.7, 1.0, HZ * 2 + 0.7, 4, 0.2), frameM, 0, TOP + 0.5, 0);
  // 간판
  const signT = canvasTex(1024, 200, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, 0);
    if (boss) { gr.addColorStop(0, '#7a3cff'); gr.addColorStop(1, '#c03cff'); } else { gr.addColorStop(0, '#ff6fa8'); gr.addColorStop(0.5, '#b47cff'); gr.addColorStop(1, '#5cc4ff'); }
    g.fillStyle = gr; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 70); g.fill();
    g.lineWidth = 10; g.strokeStyle = '#ffffff'; g.stroke();
    g.font = 'bold 112px Jua, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 18; g.strokeStyle = boss ? '#5a1fb0' : '#d94f8a'; g.strokeText(pal.name, w / 2, h / 2 + 6);
    g.fillStyle = boss ? '#ffe27a' : '#ffffff'; g.fillText(pal.name, w / 2, h / 2 + 6);
  });
  add(new THREE.PlaneGeometry(3.9, 0.76), new THREE.MeshBasicMaterial({ map: signT, transparent: true, toneMapped: false }), 0, TOP + 0.5, HZ + 0.36);
  // 전구
  const bulbs = [];
  const bulbG = new THREE.SphereGeometry(0.075, 12, 10);
  for (let i = 0; i < 16; i++) {
    const col = new THREE.Color([0xffe14a, 0xff6fb5, 0x5fd8ff][i % 3]);
    const m = new THREE.MeshBasicMaterial({ color: col.clone(), toneMapped: false });
    const b = add(bulbG, m, -HX - 0.2 + (i / 15) * (HX * 2 + 0.4), TOP + 0.04, HZ + 0.36); b.userData.col = col; bulbs.push(b);
  }
  // 앞판: 출구, 동전 투입구
  const doorT = canvasTex(256, 200, (g, w, h) => {
    g.fillStyle = '#5b3f7a'; g.beginPath(); g.roundRect(6, 6, w - 12, h - 12, 30); g.fill();
    g.fillStyle = '#2b1d3d'; g.beginPath(); g.roundRect(30, 50, w - 60, h - 80, 18); g.fill();
    g.fillStyle = '#fff'; g.font = 'bold 40px Jua, sans-serif'; g.textAlign = 'center'; g.fillText('출구', w / 2, 40);
  });
  add(new THREE.PlaneGeometry(1.1, 0.86), new THREE.MeshBasicMaterial({ map: doorT, transparent: true, toneMapped: false }), CHUTE.cx, -0.75, HZ + 0.36);
  const slotT = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#ffd36e'; g.beginPath(); g.arc(w / 2, h / 2, 110, 0, 7); g.fill();
    g.fillStyle = '#7a4b00'; g.fillRect(w / 2 - 12, 60, 24, 136);
    g.font = '60px serif'; g.textAlign = 'center'; g.fillText('⭐', w / 2, 246);
  });
  add(new THREE.PlaneGeometry(0.55, 0.55), new THREE.MeshBasicMaterial({ map: slotT, transparent: true, toneMapped: false }), 1.45, -0.7, HZ + 0.36);
  // 출구 칸막이 (투명 상자)
  const chuteM = M(0xffffff, { transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide });
  const cw = CHUTE.x1 - CHUTE.x0, cd = CHUTE.z1 - CHUTE.z0;
  add(new THREE.PlaneGeometry(cd, 0.9), chuteM, CHUTE.x1, 0.45, CHUTE.cz).rotation.y = Math.PI / 2;
  add(new THREE.PlaneGeometry(cw, 0.9), chuteM, CHUTE.cx, 0.45, CHUTE.z0);
  add(new THREE.PlaneGeometry(cw - 0.02, cd - 0.02), new THREE.MeshBasicMaterial({ color: 0x3a2456 }), CHUTE.cx, 0.012, CHUTE.cz).rotation.x = -Math.PI / 2;
  const rimM = M(0xffe27a, { roughness: 0.3 });
  add(new THREE.BoxGeometry(0.06, 0.06, cd), rimM, CHUTE.x1, 0.9, CHUTE.cz);
  add(new THREE.BoxGeometry(cw, 0.06, 0.06), rimM, CHUTE.cx, 0.9, CHUTE.z0);

  // ---------- 집게 ----------
  const metal = M(pal.claw, { metalness: 0.85, roughness: 0.25 });
  const railM = M(0xb9a6d6, { metalness: 0.4, roughness: 0.35 });
  add(new THREE.BoxGeometry(HX * 2, 0.08, 0.1), railM, 0, TOP - 0.15, -HZ + 0.12);
  add(new THREE.BoxGeometry(HX * 2, 0.08, 0.1), railM, 0, TOP - 0.15, HZ - 0.12);
  const bridge = add(new THREE.BoxGeometry(0.14, 0.1, HZ * 2 - 0.2), railM, 0, TOP - 0.1, 0);
  const trolley = add(new RoundedBoxGeometry(0.42, 0.22, 0.42, 3, 0.06), M(0xff7eb3, { roughness: 0.3 }), 0, TOP - 0.22, 0);
  const cable = add(new THREE.CylinderGeometry(0.018, 0.018, 1, 8), M(0x8a8fa8, { metalness: 0.6 }), 0, 0, 0);
  const claw = new THREE.Group(); scene.add(claw);
  add(new THREE.SphereGeometry(0.17, 20, 16), metal, 0, 0, 0, claw);
  add(new THREE.CylinderGeometry(0.11, 0.15, 0.22, 16), metal, 0, 0.15, 0, claw);
  const pivots = [];
  for (let i = 0; i < 3; i++) {
    const prong = new THREE.Group(); prong.rotation.y = (i * Math.PI * 2) / 3; claw.add(prong);
    const piv = new THREE.Group(); piv.position.set(0.12, -0.04, 0); prong.add(piv);
    add(new THREE.CylinderGeometry(0.035, 0.035, 0.46, 8), metal, 0, -0.23, 0, piv);
    const tip = new THREE.Group(); tip.position.set(0, -0.46, 0); tip.rotation.z = -1.0; piv.add(tip);
    add(new THREE.CylinderGeometry(0.03, 0.022, 0.26, 8), metal, 0, -0.13, 0, tip);
    add(new THREE.SphereGeometry(0.04, 8, 8), metal, 0, -0.26, 0, tip);
    pivots.push(piv);
  }
  // 조준: 빛줄기 + 바닥 표시
  const beam = add(new THREE.CylinderGeometry(0.02, 0.02, 1, 6), new THREE.MeshBasicMaterial({ color: 0xff4f9a, transparent: true, opacity: 0.55, depthWrite: false }), 0, 0, 0);
  const ring = add(new THREE.RingGeometry(0.22, 0.32, 32), new THREE.MeshBasicMaterial({ color: 0xff4f9a, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }), 0, 0, 0);
  ring.rotation.x = -Math.PI / 2;
  const dot = add(new THREE.CircleGeometry(0.2, 24), new THREE.MeshBasicMaterial({ color: 0x3a2456, transparent: true, opacity: 0.25, depthWrite: false }), 0, 0, 0);
  dot.rotation.x = -Math.PI / 2;

  // ---------- 인형 ----------
  const shadowG = new THREE.CircleGeometry(0.34, 20);
  const shadowM = new THREE.MeshBasicMaterial({ color: 0x3a2456, transparent: true, opacity: 0.16, depthWrite: false });
  let dolls = [];
  function makeDoll(d, x, y, z) {
    const src = dollSrc(d);
    const map = FAILED.has(src) ? emojiTex(d.emoji) : tex(src);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, alphaTest: 0.08 }));
    sp.center.set(0.5, 0.02);
    const s = 1.05 + (gradeRank(d.grade) <= 1 ? 0.12 : 0);
    sp.scale.set(s, s, 1);
    sp.position.set(x, y, z);
    scene.add(sp);
    const sh = add(shadowG, shadowM, x, 0.01 + y * 0.002, z); sh.rotation.x = -Math.PI / 2;
    let glow = null;
    if (gradeRank(d.grade) <= 1) {
      glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: d.grade === 'SSS' ? 0xff9de0 : 0xffd24a, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      glow.scale.set(1.5, 1.5, 1); glow.center.set(0.5, 0.25); glow.position.set(x, y, z); scene.add(glow);
    }
    let badge = null;
    if (gradeRank(d.grade) <= gradeRank('A')) {
      badge = new THREE.Sprite(new THREE.SpriteMaterial({ map: badgeTex(d.grade), transparent: true, depthTest: false, toneMapped: false }));
      badge.scale.set(0.42, 0.24, 1); badge.renderOrder = 5; scene.add(badge);
    }
    return { d, sp, sh, glow, badge, x, y, z, s, vy: 0, falling: false, gone: false };
  }
  const glowTex = canvasTex(128, 128, (g) => {
    const r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  });
  const BADGES = {};
  function badgeTex(gr) {
    if (BADGES[gr]) return BADGES[gr];
    const info = GRADE_INFO[gr];
    return (BADGES[gr] = canvasTex(140, 80, (g, w, h) => {
      let fill = info.color;
      if (fill.startsWith('linear')) { const lg = g.createLinearGradient(0, 0, w, 0); ['#ff7eb3', '#ffd36e', '#7ee8fa', '#b388ff'].forEach((c, i) => lg.addColorStop(i / 3, c)); fill = lg; }
      g.fillStyle = fill; g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, 30); g.fill();
      g.lineWidth = 6; g.strokeStyle = '#fff'; g.stroke();
      g.fillStyle = info.text; g.font = 'bold 50px Jua, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(gr, w / 2, h / 2 + 3);
    }));
  }
  function clearDolls() { dolls.forEach((o) => { scene.remove(o.sp); scene.remove(o.sh); if (o.glow) scene.remove(o.glow); if (o.badge) scene.remove(o.badge); }); dolls = []; }
  function inChute(x, z) { return x < CHUTE.x1 + 0.25 && z > CHUTE.z0 - 0.25; }
  function fillPit() {
    clearDolls();
    const forced = !boss && p.pity >= 9;
    const n = boss ? 9 : 16;
    const pts = [];
    let guard = 0;
    while (pts.length < n && guard++ < 2000) {
      const x = -HX + 0.4 + Math.random() * (HX * 2 - 0.8), z = -HZ + 0.4 + Math.random() * (HZ * 2 - 0.7);
      if (inChute(x, z)) continue;
      if (pts.some((q) => Math.hypot(q.x - x, q.z - z) < 0.62)) continue;
      pts.push({ x, z });
    }
    pts.sort((a, b) => a.z - b.z);
    pts.forEach((q, i) => {
      const d = rollDoll({ boss, minB: forced });
      const y = Math.random() < 0.35 ? 0.18 + Math.random() * 0.22 : 0;
      dolls.push(makeDoll(d, q.x, y, q.z));
    });
    if (forced) say('🍀 행운 보장! 이번 판은 모두 B등급 이상이에요');
  }
  function placeSprite(o) {
    o.sp.position.set(o.x, o.y, o.z);
    if (o.glow) o.glow.position.set(o.x, o.y, o.z);
    if (o.badge) { o.badge.position.set(o.x, o.y + o.s + 0.12, o.z); o.badge.visible = !o.gone && o !== st.held; }
    o.sh.position.set(o.x, 0.012, o.z);
    o.sh.visible = !o.gone && o.y < 2;
  }
  function surfaceAt(x, z, except) {
    let top = 0.05;
    dolls.forEach((o) => { if (o.gone || o === except || o === st.held) return; if (Math.hypot(o.x - x, o.z - z) < 0.42) top = Math.max(top, o.y + o.s * 0.78); });
    return top;
  }

  // ---------- 상태 ----------
  const st = { x: CHUTE.cx, z: CHUTE.cz, y: REST_Y, open: 1, phase: 'ready', timer: TIME, held: null, result: null, tries: boss ? 3 : 0, target: 0, lastTick: 0 };
  const input = { l: 0, r: 0, u: 0, d: 0 };
  const lim = { x0: -HX + 0.28, x1: HX - 0.28, z0: -HZ + 0.28, z1: HZ - 0.28 };

  function moveVec() {
    const ix = input.r - input.l, iu = input.u - input.d;
    if (!ix && !iu) return null;
    const fwd = new THREE.Vector3(); camera.getWorldDirection(fwd); fwd.y = 0; fwd.normalize();
    const right = new THREE.Vector3(-fwd.z, 0, fwd.x);
    // 화면 기준 가장 가까운 축으로 고정 (대각선 방지 → 아이들이 쉽게)
    const snap = (v) => (Math.abs(v.x) > Math.abs(v.z) ? new THREE.Vector3(Math.sign(v.x), 0, 0) : new THREE.Vector3(0, 0, Math.sign(v.z)));
    const m = new THREE.Vector3();
    if (ix) m.add(snap(right).multiplyScalar(ix));
    if (iu) m.add(snap(fwd).multiplyScalar(iu));
    return m;
  }

  function startRound(free) {
    if (st.phase !== 'ready') return;
    if (boss) { if (p.boss.done) { toast('이번 주 보스 도전은 끝났어요'); return; } }
    else if (free) { if (p.stars < 5) return; p.stars -= 5; save(); updateHud(); }
    else if (!spendCoins(MACHINES.crane.cost)) return;
    p.plays++; save();
    st.phase = 'count'; st.result = null; st.timer = TIME;
    sync();
    big('준비!', 700, 'ready'); SFX.click();
    setTimeout(() => { if (!alive) return; big('출발!', 600, 'go'); SFX.good(); st.phase = 'move'; say('◀ ▶ ▲ ▼ 로 움직이고 [잡기!]'); sync(); }, 800);
  }
  function grab() {
    if (st.phase !== 'move') return;
    st.phase = 'down'; st.target = surfaceAt(st.x, st.z) + 0.52; SFX.click(); sync();
    say('내려간다~');
  }
  function decide() {
    let best = null, bd = 1e9;
    dolls.forEach((o) => {
      if (o.gone || o.falling) return;
      const d = Math.hypot(o.x - st.x, o.z - st.z);
      if (d < 0.5 && (best === null || o.y > best.y + 0.05 || (Math.abs(o.y - best.y) < 0.05 && d < bd))) { best = o; bd = d; }
    });
    if (!best) { st.result = 'miss'; return; }
    const base = { D: 0.86, C: 0.8, B: 0.7, A: 0.62, S: 0.55, SS: 0.48, SSS: 0.42 }[best.d.grade];
    const pWin = Math.min(0.97, base * (1 - bd / 0.75) + (isJia ? 0.1 : 0) + (boss ? 0.3 : 0));
    const r = Math.random();
    if (r < pWin) st.result = 'win';
    else if (r < pWin + 0.4) st.result = 'slip';
    else { st.result = 'miss'; return; }
    st.held = best; best.sh.visible = false;
  }
  function finish(won, d) {
    st.phase = 'over';
    if (won) {
      big('성공!', 1200, 'win'); SFX.win();
      setTimeout(() => {
        if (!alive) return;
        if (boss) { p.boss.done = true; save(); }
        reveal(d, { source: boss ? '레전드 보스' : '집게 크레인' });
        reset();
      }, 700);
      return;
    }
    SFX.bad();
    if (boss) {
      st.tries--;
      if (st.tries > 0) { big(`기회 ${st.tries}번 남았어요`, 1200); st.phase = 'move'; st.timer = TIME; sync(); return; }
      p.boss.done = true; save(); say('보스 도전이 끝났어요. 다음 주에 또 만나요!');
    } else {
      addStar();
      big(st.result === 'slip' ? '앗, 미끄러졌어요!' : '아쉬워요!', 1200, 'fail');
      say('행운별 +1 ⭐ 별 5개를 모으면 무료 찬스!');
    }
    setTimeout(() => alive && reset(), 1200);
  }
  function reset() {
    st.phase = 'ready'; st.open = 1; st.held = null; st.timer = TIME;
    say(boss ? (p.boss.done ? '이번 주 보스 도전 끝! 다음 주에 만나요' : '') : '한 번 더 도전해 볼까요?');
    if (!boss) fillPit();
    sync();
  }

  // ---------- 시점 회전 (드래그) ----------
  let drag = null;
  canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, yaw: cam.yawT }; });
  window.addEventListener('pointermove', onDrag);
  window.addEventListener('pointerup', onUp);
  function onDrag(e) { if (!drag) return; cam.yawT = Math.max(-1.45, Math.min(1.45, drag.yaw - (e.clientX - drag.x) * 0.008)); }
  function onUp() { drag = null; }
  btnView.onclick = () => { SFX.click(); cam.yawT = Math.abs(cam.yawT) > 0.7 ? 0 : 1.4; };

  // ---------- 애니메이션 ----------
  let alive = true, last = performance.now(), raf = 0, t = 0;
  function frame(now) {
    if (!alive) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;

    if (st.phase === 'move') {
      const m = moveVec();
      if (m) {
        st.x = Math.max(lim.x0, Math.min(lim.x1, st.x + m.x * 1.7 * dt));
        st.z = Math.max(lim.z0, Math.min(lim.z1, st.z + m.z * 1.7 * dt));
        if (Math.random() < 0.15) SFX.move();
      }
      st.timer -= dt;
      const sec = Math.ceil(st.timer);
      if (st.timer <= 5 && sec !== st.lastTick && sec > 0) { st.lastTick = sec; SFX.click(); }
      if (st.timer <= 0) { st.timer = 0; big('시간 끝!', 900, 'fail'); grab(); }
    } else if (st.phase === 'down') {
      st.y -= 2.1 * dt;
      if (st.y <= st.target) { st.y = st.target; st.phase = 'close'; }
    } else if (st.phase === 'close') {
      st.open -= 2.2 * dt;
      if (st.open <= 0) { st.open = 0; decide(); st.phase = 'up'; if (st.result === 'miss') say('허공을 잡았어요…'); else say('잡았다!'); }
    } else if (st.phase === 'up') {
      st.y += 1.5 * dt;
      if (st.result === 'slip' && st.held && st.y > 2.3) { const o = st.held; st.held = null; o.falling = true; o.vy = 0; o.x = st.x; o.z = st.z; SFX.drop(); say('앗! 놓쳤어요'); }
      if (st.y >= REST_Y) { st.y = REST_Y; st.phase = 'carry'; }
    } else if (st.phase === 'carry') {
      const dx = CHUTE.cx - st.x, dz = CHUTE.cz - st.z, dist = Math.hypot(dx, dz);
      const sp = 1.5 * dt;
      if (dist <= sp) {
        st.x = CHUTE.cx; st.z = CHUTE.cz;
        st.phase = 'release';
      } else { st.x += (dx / dist) * sp; st.z += (dz / dist) * sp; }
    } else if (st.phase === 'release') {
      st.open = Math.min(1, st.open + 2.5 * dt);
      if (st.held) { const o = st.held; st.held = null; o.falling = true; o.vy = 0; o.x = st.x; o.z = st.z; o.toChute = true; SFX.drop(); }
      if (st.open >= 1 && !dolls.some((o) => o.falling && o.toChute)) {
        const won = st.result === 'win';
        const w = dolls.find((o) => o.toChute && o.gone && !o.counted);
        if (w) w.counted = true;
        finish(won, w ? w.d : null);
      }
    }

    // 잡힌 인형
    if (st.held) { const o = st.held; o.x = st.x; o.z = st.z; o.y = st.y - 0.92; }
    // 떨어지는 인형
    dolls.forEach((o) => {
      if (!o.falling) return;
      o.vy += 9 * dt; o.y -= o.vy * dt;
      if (o.toChute) { if (o.y < -1.2) { o.falling = false; o.gone = true; o.sp.visible = false; if (o.glow) o.glow.visible = false; if (o.badge) o.badge.visible = false; } }
      else { const s = surfaceAt(o.x, o.z, o) - 0.05; if (o.y <= Math.max(0, s)) { o.y = Math.max(0, s); o.falling = false; } }
    });
    dolls.forEach(placeSprite);
    if (st.held) st.held.sh.visible = false;

    // 집게 그리기
    claw.position.set(st.x, st.y, st.z);
    bridge.position.x = st.x;
    trolley.position.set(st.x, TOP - 0.22, st.z);
    const clen = TOP - 0.3 - (st.y + 0.25);
    cable.scale.y = Math.max(0.01, clen); cable.position.set(st.x, st.y + 0.25 + clen / 2, st.z);
    const ang = 0.12 + st.open * 0.55;
    pivots.forEach((pv) => (pv.rotation.z = ang));
    claw.rotation.y = Math.sin(t * 0.8) * 0.05;
    // 조준
    const aiming = st.phase === 'move' || st.phase === 'count' || st.phase === 'ready';
    const surf = surfaceAt(st.x, st.z);
    ring.visible = dot.visible = beam.visible = aiming;
    ring.position.set(st.x, surf + 0.02, st.z); dot.position.set(st.x, surf + 0.015, st.z);
    ring.scale.setScalar(1 + Math.sin(t * 6) * 0.08);
    const blen = st.y - 0.6 - surf;
    beam.scale.y = Math.max(0.01, blen); beam.position.set(st.x, surf + blen / 2, st.z);
    // 전구 깜빡이
    bulbs.forEach((b, i) => b.material.color.copy(b.userData.col).multiplyScalar((Math.floor(t * 4) + i) % 2 ? 1.4 : 0.35));
    dolls.forEach((o) => { if (o.glow) o.glow.material.opacity = 0.55 + Math.sin(t * 3 + o.x) * 0.3; });

    // 카메라
    cam.yaw += (cam.yawT - cam.yaw) * Math.min(1, dt * 5);
    const rr = cam.r + Math.abs(Math.sin(cam.yaw)) * 1.6;
    camera.position.set(Math.sin(cam.yaw) * rr, cam.h + Math.abs(Math.sin(cam.yaw)) * 0.8, Math.cos(cam.yaw) * rr);
    camera.lookAt(cam.look);
    btnView.textContent = Math.abs(cam.yawT) > 0.7 ? '👀 앞에서 보기' : '👀 옆에서 보기';

    // 타이머 표시
    elNum.textContent = Math.ceil(st.timer);
    elBar.style.width = `${(st.timer / TIME) * 100}%`;
    elTimer.classList.toggle('hurry', st.phase === 'move' && st.timer <= 5);
    elTimer.classList.toggle('idle', st.phase !== 'move');

    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }

  function resize() {
    const w = wrap.clientWidth, h = wrap.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // 세로 화면일수록 멀리서 보기
    cam.r = w / h < 0.8 ? 12.4 : 10.2;
    cam.h = w / h < 0.8 ? 6.0 : 5.4;
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize); ro.observe(wrap);

  // ---------- 조작판 ----------
  ctrl.innerHTML = `
    <div class="console">
      <div class="dpad">
        <button class="dk up" data-k="u" aria-label="뒤로">▲</button>
        <button class="dk left" data-k="l" aria-label="왼쪽">◀</button>
        <span class="dmid">🕹️</span>
        <button class="dk right" data-k="r" aria-label="오른쪽">▶</button>
        <button class="dk down" data-k="d" aria-label="앞으로">▼</button>
      </div>
      <button class="grabbtn">잡기!</button>
    </div>
    <div class="crow">
      <button class="big start">${boss ? '👑 보스 도전 시작!' : `🪙 코인 ${MACHINES.crane.cost}개 넣기`}</button>
      <button class="big lucky">⭐ 행운 찬스</button>
    </div>`;
  const dks = ctrl.querySelectorAll('.dk'), bGrab = ctrl.querySelector('.grabbtn'), bStart = ctrl.querySelector('.start'), bLucky = ctrl.querySelector('.lucky');
  dks.forEach((b) => {
    const k = b.dataset.k;
    const on = (e) => { e.preventDefault(); input[k] = 1; b.classList.add('on'); };
    const off = () => { input[k] = 0; b.classList.remove('on'); };
    b.addEventListener('pointerdown', on);
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => b.addEventListener(ev, off));
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  });
  bGrab.onclick = grab;
  bStart.onclick = () => startRound(false);
  bLucky.onclick = () => startRound(true);
  function sync() {
    const moving = st.phase === 'move';
    dks.forEach((b) => (b.disabled = !moving));
    bGrab.disabled = !moving;
    bStart.disabled = st.phase !== 'ready' || (boss && p.boss.done);
    bLucky.style.display = !boss && p.stars >= 5 ? '' : 'none';
    bLucky.disabled = st.phase !== 'ready';
    ctrl.classList.toggle('playing', st.phase !== 'ready');
  }
  const KEYS = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd', a: 'l', d: 'r', w: 'u', s: 'd' };
  const key = (e) => {
    const k = KEYS[e.key];
    if (k) { e.preventDefault(); input[k] = e.type === 'keydown' ? 1 : 0; return; }
    if (e.key === ' ' && e.type === 'keydown') { e.preventDefault(); st.phase === 'move' ? grab() : startRound(false); }
  };
  window.addEventListener('keydown', key); window.addEventListener('keyup', key);

  setTimeout(() => wrap.querySelector('.c3d-help')?.classList.add('gone'), 6000);
  canvas.addEventListener('pointerdown', () => wrap.querySelector('.c3d-help')?.classList.add('gone'), { once: true });
  fillPit();
  if (boss) say('전설의 인형이 기다려요! 기회는 3번 ✨');
  else if (!(p.pity >= 9)) say('코인을 넣으면 시작해요! 가운데를 노려 봐요');
  sync();
  resize();
  raf = requestAnimationFrame(frame);

  return () => {
    alive = false; cancelAnimationFrame(raf); ro.disconnect();
    window.removeEventListener('keydown', key); window.removeEventListener('keyup', key);
    window.removeEventListener('pointermove', onDrag); window.removeEventListener('pointerup', onUp);
    renderer.dispose();
  };
};
