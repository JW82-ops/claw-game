// 뽑기 기계 4종: 집게 크레인, 캡슐 가챠, 줄 자르기, 레전드 보스
const MACHINES = {
  crane: { name: '집게 크레인', cost: 3, desc: '집게를 움직여 인형을 잡아요', type: '실력' },
  gacha: { name: '캡슐 가챠', cost: 2, desc: '레버를 돌리면 캡슐이 나와요', type: '행운' },
  string: { name: '줄 자르기', cost: 2, desc: '타이밍 맞춰 줄을 싹둑!', type: '타이밍' },
  boss: { name: '레전드 보스', cost: 0, desc: '주 1회! 퀴즈 3개 통과', type: '전설' },
};

function rollGrade(opts = {}) {
  let list = opts.boss ? [['SSS', 25], ['SS', 75]] : GRADES.map((g) => [g, GRADE_INFO[g].rate]);
  if (opts.minB) list = list.filter(([g]) => gradeRank(g) <= gradeRank('B'));
  const tot = list.reduce((s, [, w]) => s + w, 0);
  let r = Math.random() * tot;
  for (const [g, w] of list) { if ((r -= w) < 0) return g; }
  return list[list.length - 1][0];
}
function rollDoll(opts = {}) {
  const g = rollGrade(opts);
  return pick(DOLLS.filter((d) => d.grade === g));
}

// 공통: 캔버스 크기 맞추기
function setupCanvas(cv, W, H) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = W * dpr; cv.height = H * dpr;
  const ctx = cv.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

let MACHINE_STOP = null; // 현재 돌고 있는 기계 정리 함수

// ---------- 1. 집게 크레인 ----------
function startCrane(stage, ctrl, opts) {
  const boss = !!opts.boss;
  const W = 360, H = 500, FLOOR = 470, CHUTE = 78, REST = 64;
  stage.innerHTML = '<canvas class="mcanvas"></canvas><div class="mmsg"></div>';
  const cv = stage.querySelector('canvas'), msg = stage.querySelector('.mmsg');
  const ctx = setupCanvas(cv, W, H);
  const p = me();
  const easy = P === 'jia' ? 0.1 : 0;
  const st = { x: CHUTE + 30, clawY: REST, open: 1, phase: 'ready', dir: 0, held: null, result: null, timer: 0, dolls: [], t: 0, tries: boss ? 3 : 0 };

  function fillPit() {
    st.dolls = [];
    const forced = !boss && p.pity >= 9;
    const n = boss ? 5 : 6;
    for (let i = 0; i < n; i++) {
      const d = rollDoll({ boss, minB: forced });
      const size = 62;
      st.dolls.push({ d, x: CHUTE + 45 + ((W - CHUTE - 80) * (i + 0.5)) / n + R(-10, 10), y: FLOOR - size / 2 - (i % 2) * 16, s: size, vy: 0, falling: false, gone: false });
    }
    if (forced) say('🍀 행운 보장! 이번 판은 모두 B등급 이상이에요');
  }
  function say(t) { msg.textContent = t; }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    // 기계 안쪽
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, boss ? '#fff4c9' : '#ffe9f3'); g.addColorStop(1, boss ? '#ffd98a' : '#d9f4ff');
    ctx.fillStyle = g; roundRect(ctx, 0, 0, W, H, 22); ctx.fill();
    // 레일
    ctx.fillStyle = '#b9a6d6'; ctx.fillRect(14, 30, W - 28, 10);
    // 배출구
    ctx.fillStyle = '#7c6a9c'; roundRect(ctx, 10, FLOOR - 70, CHUTE - 14, 80, 10); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 15px Jalnan, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('출구', 10 + (CHUTE - 14) / 2, FLOOR - 30);
    ctx.fillStyle = '#e7d9f7'; ctx.fillRect(CHUTE - 4, FLOOR - 90, 8, 100);
    // 바닥
    ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(CHUTE + 4, FLOOR, W - CHUTE - 18, 22);
    // 인형들
    st.dolls.forEach((o) => {
      if (o.gone || o === st.held) return;
      drawDoll(ctx, o.d, o.x - o.s / 2, o.y - o.s / 2, o.s, o.s);
      ctx.fillStyle = GRADE_INFO[o.d.grade].text; ctx.font = 'bold 12px Jalnan, sans-serif';
      ctx.fillText(o.d.grade, o.x, o.y + o.s / 2 + 2);
    });
    // 집게
    ctx.strokeStyle = '#8a8fa8'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(st.x, 40); ctx.lineTo(st.x, st.clawY); ctx.stroke();
    ctx.fillStyle = boss ? '#f5b800' : '#c7ccd9';
    ctx.beginPath(); ctx.arc(st.x, st.clawY, 12, 0, Math.PI * 2); ctx.fill();
    const spread = 6 + st.open * 18;
    ctx.strokeStyle = boss ? '#e0a400' : '#9aa1b8'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    [-1, 1].forEach((s) => {
      ctx.beginPath(); ctx.moveTo(st.x + s * 6, st.clawY + 6);
      ctx.quadraticCurveTo(st.x + s * (spread + 6), st.clawY + 22, st.x + s * spread * 0.6, st.clawY + 40); ctx.stroke();
    });
    if (st.held) drawDoll(ctx, st.held.d, st.x - st.held.s / 2, st.clawY + 18, st.held.s, st.held.s);
    // 유리 반사
    ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(W - 60, 50, 16, H - 120);
    if (st.phase === 'move') {
      ctx.fillStyle = st.timer < 5 ? '#ff4d6d' : '#7c6a9c'; ctx.font = 'bold 20px Jalnan, sans-serif'; ctx.textAlign = 'right';
      ctx.fillText(`⏱ ${Math.ceil(st.timer)}`, W - 18, 70); ctx.textAlign = 'center';
    }
  }

  function grab() {
    if (st.phase !== 'move') return;
    st.phase = 'down'; SFX.click(); setButtons();
  }
  function decide() {
    let best = null, bd = 1e9;
    st.dolls.forEach((o) => { if (!o.gone && !o.falling) { const d = Math.abs(o.x - st.x); if (d < bd) { bd = d; best = o; } } });
    if (!best || bd > 30) { st.result = 'miss'; return; }
    const base = { D: 0.85, C: 0.78, B: 0.68, A: 0.6, S: 0.52, SS: 0.45, SSS: 0.4 }[best.d.grade];
    const pWin = Math.min(0.97, base * (1 - bd / 55) + easy + (boss ? 0.3 : 0));
    const r = Math.random();
    if (r < pWin) { st.result = 'win'; st.held = best; }
    else if (r < pWin + 0.4) { st.result = 'slip'; st.held = best; }
    else st.result = 'miss';
  }

  let last = performance.now(), raf = 0, alive = true;
  function loop(now) {
    if (!alive) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now; st.t += dt;
    if (st.phase === 'move') {
      if (st.dir) { st.x = Math.max(CHUTE + 22, Math.min(W - 30, st.x + st.dir * 150 * dt)); if (Math.random() < 0.2) SFX.move(); }
      st.timer -= dt;
      if (st.timer <= 0) { say('시간 끝! 자동으로 내려가요'); grab(); }
    } else if (st.phase === 'down') {
      st.clawY += 230 * dt;
      if (st.clawY >= FLOOR - 92) { st.clawY = FLOOR - 92; st.phase = 'close'; }
    } else if (st.phase === 'close') {
      st.open -= 2.5 * dt;
      if (st.open <= 0) { st.open = 0; decide(); st.phase = 'up'; }
    } else if (st.phase === 'up') {
      st.clawY -= 170 * dt;
      if (st.result === 'slip' && st.held && st.clawY < FLOOR - 200) {
        const o = st.held; st.held = null; o.falling = true; o.vy = 0; o.y = st.clawY + 18 + o.s / 2; o.x = st.x;
        say('앗! 미끄러졌어요 😢'); SFX.drop();
      }
      if (st.clawY <= REST) { st.clawY = REST; st.phase = st.result === 'win' ? 'carry' : 'end'; }
    } else if (st.phase === 'carry') {
      st.x -= 140 * dt;
      if (st.x <= 44) {
        st.x = 44; st.open = 1;
        const o = st.held; st.held = null; o.falling = true; o.vy = 0; o.x = 44; o.y = st.clawY + 18 + o.s / 2;
        st.phase = 'dropping'; SFX.drop();
      }
    } else if (st.phase === 'end') {
      st.open = Math.min(1, st.open + 2 * dt);
      if (st.open >= 1) finish(false);
    }
    st.dolls.forEach((o) => {
      if (!o.falling) return;
      o.vy += 900 * dt; o.y += o.vy * dt;
      if (o.x < CHUTE) { if (o.y > H + 40) { o.gone = true; o.falling = false; if (st.phase === 'dropping') finish(true, o.d); } }
      else if (o.y >= FLOOR - o.s / 2) { o.y = FLOOR - o.s / 2; o.falling = false; }
    });
    draw();
    raf = requestAnimationFrame(loop);
  }

  function finish(won, d) {
    if (st.phase === 'over') return;
    st.phase = 'over';
    if (won) {
      say('🎉 성공!');
      setTimeout(() => {
        if (boss) { p.boss.done = true; save(); }
        reveal(d, { source: boss ? '레전드 보스' : '집게 크레인' });
        afterRound();
      }, 400);
    } else {
      if (boss) {
        st.tries--;
        if (st.tries > 0) { say(`아쉬워요! 남은 기회 ${st.tries}번`); st.phase = 'move'; st.timer = 20; st.open = 1; st.x = CHUTE + 30; setButtons(); return; }
        p.boss.done = true; save(); say('보스 도전이 끝났어요. 다음 주에 또 만나요!');
      } else {
        addStar();
        say(st.result === 'miss' ? '아무것도 못 잡았어요. 행운별 +1 ⭐' : '아까워요! 행운별 +1 ⭐');
      }
      SFX.bad();
      afterRound();
    }
  }
  function afterRound() {
    st.phase = 'ready'; st.open = 1; st.x = CHUTE + 30;
    if (!boss) { fillPit(); }
    setButtons();
  }

  function startRound(free) {
    if (st.phase !== 'ready') return;
    if (boss) {
      if (p.boss.done) { toast('이번 주 보스 도전은 끝났어요'); return; }
      st.tries = 3;
    } else if (free) { if (p.stars < 5) return; p.stars -= 5; save(); updateHud(); }
    else if (!spendCoins(MACHINES.crane.cost)) return;
    p.plays++; save();
    st.phase = 'move'; st.timer = 20; st.result = null;
    say('◀ ▶ 로 움직이고 [잡기!]를 눌러요');
    setButtons();
  }

  ctrl.innerHTML = `
    <div class="crow">
      <button class="cbtn arrow" data-d="-1">◀</button>
      <button class="cbtn grab">잡기!</button>
      <button class="cbtn arrow" data-d="1">▶</button>
    </div>
    <div class="crow">
      <button class="big start">${boss ? '보스 도전 시작!' : `코인 ${MACHINES.crane.cost}개로 시작`}</button>
      <button class="big lucky">행운 찬스 ⭐5</button>
    </div>`;
  const bStart = ctrl.querySelector('.start'), bLucky = ctrl.querySelector('.lucky'), bGrab = ctrl.querySelector('.grab');
  const arrows = ctrl.querySelectorAll('.arrow');
  function setButtons() {
    const moving = st.phase === 'move';
    arrows.forEach((b) => (b.disabled = !moving));
    bGrab.disabled = !moving;
    bStart.disabled = st.phase !== 'ready' || (boss && p.boss.done);
    bLucky.style.display = !boss && p.stars >= 5 ? '' : 'none';
    bLucky.disabled = st.phase !== 'ready';
  }
  arrows.forEach((b) => {
    const d = +b.dataset.d;
    const on = (e) => { e.preventDefault(); st.dir = d; };
    const off = () => { if (st.dir === d) st.dir = 0; };
    b.addEventListener('pointerdown', on);
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => b.addEventListener(ev, off));
  });
  bGrab.onclick = grab;
  bStart.onclick = () => startRound(false);
  bLucky.onclick = () => startRound(true);
  const key = (e) => {
    if (e.key === 'ArrowLeft') st.dir = e.type === 'keydown' ? -1 : 0;
    else if (e.key === 'ArrowRight') st.dir = e.type === 'keydown' ? 1 : 0;
    else if (e.key === ' ' && e.type === 'keydown') { e.preventDefault(); if (st.phase === 'move') grab(); else startRound(false); }
  };
  window.addEventListener('keydown', key); window.addEventListener('keyup', key);

  fillPit();
  if (boss) say('전설의 인형이 기다려요! 기회는 3번 ✨'); else if (!(p.pity >= 9)) say('코인을 넣고 시작해요!');
  setButtons();
  raf = requestAnimationFrame(loop);
  return () => { alive = false; cancelAnimationFrame(raf); window.removeEventListener('keydown', key); window.removeEventListener('keyup', key); };
}

// ---------- 2. 캡슐 가챠 ----------
const CAPSULE_IDX = { D: 0, C: 1, B: 2, A: 3, S: 4, SS: 5, SSS: 5 };
function startGacha(stage, ctrl) {
  const p = me();
  stage.innerHTML = `
    <div class="gacha">
      <div class="gacha-machine"></div>
      <div class="gacha-out"></div>
    </div><div class="mmsg">레버를 돌려 캡슐을 뽑아요!</div>`;
  const mach = stage.querySelector('.gacha-machine'), out = stage.querySelector('.gacha-out'), msg = stage.querySelector('.mmsg');
  if (!FAILED.has(IMG.machine.gacha)) mach.style.backgroundImage = `url("${IMG.machine.gacha}")`; else mach.textContent = '🎰';
  ctrl.innerHTML = `<div class="crow"><button class="big spin">돌리기 ${ICO('coin')} ${MACHINES.gacha.cost}</button><button class="big lucky">${ICO('star')} 행운 찬스</button></div>`;
  const bSpin = ctrl.querySelector('.spin'), bLucky = ctrl.querySelector('.lucky');
  let busy = false;
  const sync = () => { bSpin.disabled = busy; bLucky.style.display = p.stars >= 5 ? '' : 'none'; bLucky.disabled = busy; };
  function spin(free) {
    if (busy) return;
    if (free) { if (p.stars < 5) return; p.stars -= 5; save(); updateHud(); }
    else if (!spendCoins(MACHINES.gacha.cost)) return;
    busy = true; sync(); p.plays++; save();
    const d = rollDoll({ minB: p.pity >= 9 });
    out.innerHTML = '';
    msg.textContent = '드르륵 드르륵…';
    mach.classList.remove('shake'); void mach.offsetWidth; mach.classList.add('shake');
    SFX.move(); setTimeout(SFX.move, 200); setTimeout(SFX.move, 400);
    setTimeout(() => {
      SFX.drop();
      const cap = imgEl(capsuleSrc(CAPSULE_IDX[d.grade]), 'capsule drop', '🥚');
      if (d.grade === 'SSS' || d.grade === 'SS') cap.classList.add('glow');
      out.appendChild(cap);
      msg.textContent = '캡슐을 눌러서 열어 보세요!';
      cap.onclick = () => {
        cap.onclick = null; cap.classList.add('pop'); SFX.good();
        setTimeout(() => { out.innerHTML = ''; msg.textContent = '레버를 돌려 캡슐을 뽑아요!'; busy = false; sync(); reveal(d, { source: '캡슐 가챠' }); }, 450);
      };
    }, 1100);
  }
  bSpin.onclick = () => spin(false);
  bLucky.onclick = () => spin(true);
  sync();
  return () => {};
}

// ---------- 3. 줄 자르기 ----------
function startString(stage, ctrl) {
  const p = me();
  const W = 360, H = 480, RAIL = Math.round(H * 0.17), FLOOR = Math.round(H * 0.84);
  const BG = 'img/bg/string.webp', CUTTER = 'img/ui/cutter.webp';
  loadImg(BG); loadImg(CUTTER);
  stage.innerHTML = '<canvas class="mcanvas"></canvas><div class="mmsg"></div>';
  const cv = stage.querySelector('canvas'), msg = stage.querySelector('.mmsg');
  const ctx = setupCanvas(cv, W, H);
  const say = (t) => (msg.textContent = t);
  const WIN = { D: 15, C: 13, B: 11, A: 10, S: 9, SS: 8, SSS: 7 };
  const extra = P === 'jia' ? 4 : 0;
  const st = { boxes: [], phase: 'ready', t: 0, sx: 40, speed: P === 'jia' ? 1.2 : 1.6, cutFlash: 0 };

  function fill() {
    const forced = p.pity >= 9;
    st.boxes = [0, 1, 2, 3, 4].map((i) => {
      const d = rollDoll({ minB: forced });
      return { d, ax: 64 + i * 58, len: 110 + R(0, 5) * 22, cut: false, x: 0, y: 0, vx: 0, vy: 0, ph: Math.random() * 6 };
    });
    if (forced) say('🍀 행운 보장! 모두 B등급 이상이에요');
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    if (imgOk(BG)) ctx.drawImage(IMGCACHE[BG].img, 0, 0, W, H);
    else { ctx.fillStyle = '#fff1dc'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#e6a07a'; ctx.fillRect(10, RAIL - 6, W - 20, 12); }
    st.boxes.forEach((b) => {
      if (!b.cut) {
        const a = Math.sin(st.t * 1.4 + b.ph) * 0.07;
        b.x = b.ax + b.len * Math.sin(a); b.y = RAIL + b.len * Math.cos(a);
        ctx.strokeStyle = '#8b6b5a'; ctx.lineWidth = Math.max(1, (WIN[b.d.grade] + extra) / 6);
        ctx.beginPath(); ctx.moveTo(b.ax, RAIL); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      const s = 58;
      if (gradeRank(b.d.grade) <= 1) {
        const gl = ctx.createRadialGradient(b.x, b.y + s / 2, 4, b.x, b.y + s / 2, s);
        gl.addColorStop(0, b.d.grade === 'SSS' ? 'rgba(255,140,220,.7)' : 'rgba(255,210,80,.7)'); gl.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = gl; ctx.fillRect(b.x - s, b.y - s / 2, s * 2, s * 2);
      }
      ctx.fillStyle = 'rgba(255,255,255,.55)'; roundRect(ctx, b.x - s / 2, b.y, s, s, 14); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke();
      drawDoll(ctx, b.d, b.x - s / 2 + 2, b.y + 1, s - 4, s - 4);
      // 등급 리본
      const gi = GRADE_INFO[b.d.grade], pw = 30, ph = 17, py = b.y + s - 6;
      let fill = gi.color;
      if (fill.startsWith('linear')) { const lg = ctx.createLinearGradient(b.x - pw / 2, 0, b.x + pw / 2, 0); ['#ff7eb3', '#ffd36e', '#7ee8fa', '#b388ff'].forEach((c, k) => lg.addColorStop(k / 3, c)); fill = lg; }
      ctx.fillStyle = fill; roundRect(ctx, b.x - pw / 2, py, pw, ph, 8); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = gi.text; ctx.font = '13px Jalnan, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(b.d.grade, b.x, py + ph / 2 + 1); ctx.textBaseline = 'alphabetic';
    });
    // 가위
    if (st.phase === 'aim') { ctx.strokeStyle = 'rgba(255,79,154,.55)'; ctx.setLineDash([5, 6]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(st.sx, RAIL + 22); ctx.lineTo(st.sx, FLOOR - 20); ctx.stroke(); ctx.setLineDash([]); }
    if (imgOk(CUTTER)) ctx.drawImage(IMGCACHE[CUTTER].img, st.sx - 31, RAIL - 25, 62, 62);
    else { ctx.save(); ctx.translate(st.sx, RAIL); ctx.font = '30px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('✂️', 0, 0); ctx.restore(); }
    if (st.cutFlash > 0) { ctx.fillStyle = `rgba(255,255,255,${st.cutFlash})`; ctx.fillRect(st.sx - 3, RAIL + 30, 6, 200); }
  }
  let last = performance.now(), raf = 0, alive = true, winner = null;
  function loop(now) {
    if (!alive) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now; st.t += dt;
    if (st.phase === 'aim') st.sx = 30 + (W - 60) * (0.5 + 0.5 * Math.sin(st.t * st.speed));
    st.cutFlash = Math.max(0, st.cutFlash - dt * 3);
    st.boxes.forEach((b) => {
      if (!b.cut) return;
      b.vy += 900 * dt; b.y += b.vy * dt; b.x += b.vx * dt;
      if (b.y > FLOOR - 58) { b.y = FLOOR - 58; b.vx = 0; if (st.phase === 'falling' && b === winner) { st.phase = 'landed'; SFX.drop(); setTimeout(done, 350); } }
    });
    draw();
    raf = requestAnimationFrame(loop);
  }
  function cut() {
    if (st.phase !== 'aim') return;
    SFX.cut(); st.cutFlash = 1;
    let best = null, bd = 1e9;
    st.boxes.forEach((b) => { if (!b.cut) { const d = Math.abs(b.ax - st.sx); if (d < bd) { bd = d; best = b; } } });
    if (best && bd <= WIN[best.d.grade] + extra) {
      best.cut = true; best.vy = 0; best.vx = (best.x - best.ax) * 0.8;
      winner = best; st.phase = 'falling'; say('싹둑! 🎁');
    } else {
      st.phase = 'ready'; addStar(); SFX.bad();
      say('아깝게 빗나갔어요! 행운별 +1 ⭐');
      sync();
    }
  }
  function done() {
    const d = winner.d; winner = null;
    reveal(d, { source: '줄 자르기' });
    fill(); st.phase = 'ready'; sync();
  }
  function start(free) {
    if (st.phase !== 'ready') return;
    if (free) { if (p.stars < 5) return; p.stars -= 5; save(); updateHud(); }
    else if (!spendCoins(MACHINES.string.cost)) return;
    p.plays++; save();
    st.phase = 'aim'; say('가위가 줄 위에 왔을 때 [싹둑!] 높은 등급일수록 줄이 가늘어요'); sync();
  }
  ctrl.innerHTML = `
    <div class="crow"><button class="cbtn cut">✂️ 싹둑!</button></div>
    <div class="crow"><button class="big start">${ICO('coin')} 코인 ${MACHINES.string.cost}개 넣기</button><button class="big lucky">${ICO('star')} 행운 찬스</button></div>`;
  const bCut = ctrl.querySelector('.cut'), bStart = ctrl.querySelector('.start'), bLucky = ctrl.querySelector('.lucky');
  function sync() {
    bCut.disabled = st.phase !== 'aim';
    bStart.disabled = st.phase !== 'ready';
    bLucky.style.display = p.stars >= 5 ? '' : 'none';
    bLucky.disabled = st.phase !== 'ready';
  }
  bCut.onclick = cut; bStart.onclick = () => start(false); bLucky.onclick = () => start(true);
  const key = (e) => { if (e.key === ' ') { e.preventDefault(); st.phase === 'aim' ? cut() : start(false); } };
  window.addEventListener('keydown', key);
  fill();
  if (!(p.pity >= 9)) say('코인을 넣고 시작해요!');
  sync();
  raf = requestAnimationFrame(loop);
  return () => { alive = false; cancelAnimationFrame(raf); window.removeEventListener('keydown', key); };
}
