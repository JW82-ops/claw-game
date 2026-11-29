// 픽사풍 2.5D 집게 크레인 — 그려진 기계 속 장면 위에서 앞·뒤·좌·우 이동
(function () {
  // 그림(3:4) 안에서 바닥의 위치 (화면 비율)
  const GEO = {
    normal: { bg: 'img/bg/pit.webp', backY: 0.593, frontY: 0.876, bx0: 0.287, bx1: 0.707, fx0: 0.1, fx1: 0.902, railY: 0.135, chute: { u: 0.15, v: 0.82 }, excl: (u, v) => u < 0.37 && v > 0.22, doll: 0.2 },
    boss: { bg: 'img/bg/pit-boss.webp', backY: 0.579, frontY: 0.94, bx0: 0.215, bx1: 0.8, fx0: 0.04, fx1: 0.96, railY: 0.09, chute: { u: 0.19, v: 0.79 }, excl: (u, v) => u < 0.41 && v > 0.27, doll: 0.22 },
  };
  const W = 600, H = 800;
  const lerp = (a, b, t) => a + (b - a) * t;

  window.startCrane25D = function (stage, ctrl, opts = {}) {
    const boss = !!opts.boss;
    const G = boss ? GEO.boss : GEO.normal;
    const p = me();
    const isJia = P === 'jia';
    const TIME = isJia ? 25 : 20;

    stage.innerHTML = `
      <div class="c3d c25">
        <canvas></canvas>
        <div class="glassfx"></div>
        <div class="c3d-top"><div class="timer"><div class="tnum">${TIME}</div><div class="tbar"><i></i></div></div></div>
        <div class="c3d-big"></div>
        <div class="c3d-msg"></div>
      </div>`;
    const wrap = stage.querySelector('.c25'), cv = wrap.querySelector('canvas');
    const elNum = wrap.querySelector('.tnum'), elBar = wrap.querySelector('.tbar i'), elTimer = wrap.querySelector('.timer');
    const elBig = wrap.querySelector('.c3d-big'), elMsg = wrap.querySelector('.c3d-msg');
    const say = (t) => (elMsg.textContent = t);
    function big(t, ms = 900, cls = '') {
      elBig.textContent = t; elBig.className = 'c3d-big on ' + cls;
      clearTimeout(big._t); big._t = setTimeout(() => (elBig.className = 'c3d-big'), ms);
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = H * dpr;
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const imgs = {};
    [G.bg, 'img/ui/claw-open.webp', 'img/ui/claw-close.webp'].forEach((src) => { loadImg(src); imgs[src] = src; });

    // ---------- 좌표 ----------
    function fp(u, v) { // 바닥 위 한 점의 화면 좌표와 크기 비율
      const y = lerp(G.backY, G.frontY, v) * H;
      const x0 = lerp(G.bx0, G.fx0, v), x1 = lerp(G.bx1, G.fx1, v);
      return { x: (x0 + u * (x1 - x0)) * W, y, s: (x1 - x0) / (G.fx1 - G.fx0) };
    }
    const dollSize = (s) => G.doll * W * s;
    const clawH = (s) => 0.3 * W * (0.55 + 0.45 * s);
    const restTip = (v) => G.railY * H + clawH(fp(0.5, v).s) + 0.02 * H;
    const dist = (a, b) => Math.hypot((a.u - b.u) * 4, (a.v - b.v) * 3);

    // ---------- 인형 ----------
    let dolls = [];
    function fillPit() {
      const forced = !boss && p.pity >= 9;
      const n = boss ? 8 : 14;
      dolls = [];
      let guard = 0;
      while (dolls.length < n && guard++ < 3000) {
        const u = 0.06 + Math.random() * 0.88, v = 0.04 + Math.random() * 0.92;
        if (G.excl(u, v)) continue;
        if (dolls.some((o) => dist(o, { u, v }) < 0.62)) continue;
        const d = rollDoll({ boss, minB: forced });
        dolls.push({ d, u, v, lift: Math.random() < 0.3 ? 0.22 : 0, air: 0, vy: 0, falling: false, gone: false, alpha: 1, ph: Math.random() * 6 });
      }
      dolls.forEach((o) => loadImg(dollSrc(o.d)));
      if (forced) say('🍀 행운 보장! 이번 판은 모두 B등급 이상이에요');
    }
    // (u,v) 위 인형 더미의 높이 (인형 크기 단위)
    function surfaceAt(u, v, except) {
      let top = 0.05;
      dolls.forEach((o) => { if (o.gone || o === except || o === st.held || o.falling) return; if (dist(o, { u, v }) < 0.5) top = Math.max(top, 0.78 + o.lift); });
      return top;
    }

    // ---------- 상태 ----------
    const st = { u: G.chute.u, v: G.chute.v, tip: 0, open: 1, phase: 'ready', timer: TIME, held: null, result: null, tries: boss ? 3 : 0, target: 0, lastTick: -1, sway: 0 };
    st.tip = restTip(st.v);
    const input = { l: 0, r: 0, u: 0, d: 0 };

    function startRound(free) {
      if (st.phase !== 'ready') return;
      if (boss) { if (p.boss.done) { toast('이번 주 보스 도전은 끝났어요'); return; } }
      else if (free) { if (p.stars < 5) return; p.stars -= 5; save(); updateHud(); }
      else if (!spendCoins(MACHINES.crane.cost)) return;
      p.plays++; save();
      st.phase = 'count'; st.result = null; st.timer = TIME; st.lastTick = -1;
      sync();
      big('준비!', 700, 'ready'); SFX.click();
      setTimeout(() => { if (!alive) return; big('출발!', 600, 'go'); SFX.good(); st.phase = 'move'; say('◀ ▶ 좌우 · ▲ 뒤로 · ▼ 앞으로, 그리고 [잡기!]'); sync(); }, 800);
    }
    function grab() {
      if (st.phase !== 'move') return;
      const f = fp(st.u, st.v);
      st.target = f.y - (surfaceAt(st.u, st.v) - 0.12) * dollSize(f.s);
      st.phase = 'down'; SFX.click(); sync(); say('내려간다~');
    }
    function decide() {
      let best = null, bd = 1e9;
      dolls.forEach((o) => {
        if (o.gone || o.falling) return;
        const d = dist(o, st);
        if (d < 0.5 && (!best || o.lift > best.lift + 0.01 || (Math.abs(o.lift - best.lift) < 0.01 && d < bd))) { best = o; bd = d; }
      });
      if (!best) { st.result = 'miss'; return; }
      const base = { D: 0.86, C: 0.8, B: 0.7, A: 0.62, S: 0.55, SS: 0.48, SSS: 0.42 }[best.d.grade];
      const pWin = Math.min(0.97, base * (1 - bd / 0.75) + (isJia ? 0.1 : 0) + (boss ? 0.3 : 0));
      const r = Math.random();
      if (r < pWin) st.result = 'win';
      else if (r < pWin + 0.4) st.result = 'slip';
      else { st.result = 'miss'; return; }
      st.held = best;
    }
    function finish(won, d) {
      st.phase = 'over';
      if (won) {
        big('성공!', 1300, 'win'); SFX.win();
        setTimeout(() => {
          if (!alive) return;
          if (boss) { p.boss.done = true; save(); }
          reveal(d, { source: boss ? '레전드 보스' : '집게 크레인' });
          reset();
        }, 800);
        return;
      }
      SFX.bad();
      if (boss) {
        st.tries--;
        if (st.tries > 0) { big(`기회 ${st.tries}번 남았어요`, 1200); st.phase = 'move'; st.timer = TIME; st.lastTick = -1; sync(); return; }
        p.boss.done = true; save(); say('보스 도전이 끝났어요. 다음 주에 또 만나요!');
      } else {
        addStar();
        big(st.result === 'slip' ? '앗, 미끄러졌어요!' : '아쉬워요!', 1200, 'fail');
        say('행운별 +1 ⭐ 별 5개를 모으면 무료 찬스!');
      }
      setTimeout(() => alive && reset(), 1300);
    }
    function reset() {
      st.phase = 'ready'; st.open = 1; st.held = null; st.timer = TIME;
      say(boss ? (p.boss.done ? '이번 주 보스 도전 끝! 다음 주에 만나요' : '') : '한 번 더 도전해 볼까요?');
      if (!boss) fillPit();
      sync();
    }

    // ---------- 그리기 ----------
    function drawDollAt(o, x, yBottom, size) {
      const src = dollSrc(o.d);
      ctx.save();
      ctx.globalAlpha = o.alpha;
      if (gradeRank(o.d.grade) <= 1 && !o.gone) {
        const g = ctx.createRadialGradient(x, yBottom - size * 0.45, size * 0.05, x, yBottom - size * 0.45, size * 0.75);
        const c = o.d.grade === 'SSS' ? '255,140,220' : '255,210,80';
        g.addColorStop(0, `rgba(${c},${0.55 + Math.sin(T * 3 + o.ph) * 0.25})`); g.addColorStop(1, `rgba(${c},0)`);
        ctx.fillStyle = g; ctx.fillRect(x - size, yBottom - size * 1.3, size * 2, size * 1.6);
      }
      drawImg(ctx, src, x - size / 2, yBottom - size, size, size, o.d.emoji);
      ctx.restore();
    }
    function badge(o, x, y, s) {
      if (gradeRank(o.d.grade) > gradeRank('A')) return;
      const info = GRADE_INFO[o.d.grade];
      const w = 46 * s + 8, h = 24 * s + 4;
      ctx.save();
      let fill = info.color;
      if (fill.startsWith('linear')) { const lg = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); ['#ff7eb3', '#ffd36e', '#7ee8fa', '#b388ff'].forEach((c, i) => lg.addColorStop(i / 3, c)); fill = lg; }
      ctx.fillStyle = fill; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, h / 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = info.text; ctx.font = `${Math.round(17 * s + 4)}px Jalnan, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(o.d.grade, x, y - h / 2 + 1);
      ctx.restore();
    }
    function drawDoll(o) {
      if (o.gone) return;
      const f = fp(o.u, o.v), size = dollSize(f.s);
      // 그림자
      ctx.fillStyle = 'rgba(70,40,100,.18)';
      ctx.beginPath(); ctx.ellipse(f.x, f.y - 2, size * 0.36, size * 0.11, 0, 0, Math.PI * 2); ctx.fill();
      const yb = f.y - o.lift * size - o.air;
      drawDollAt(o, f.x, yb, size);
      if (!o.falling) badge(o, f.x, yb - size * 0.92, f.s);
    }
    function drawClaw() {
      const f = fp(st.u, st.v), ch = clawH(f.s);
      const sway = Math.sin(T * 2.2) * 0.02 + st.sway;
      // 케이블
      ctx.strokeStyle = '#f48fb9'; ctx.lineWidth = 4 * f.s + 2;
      ctx.beginPath(); ctx.moveTo(f.x, G.railY * H - 8); ctx.lineTo(f.x, st.tip - ch + 6); ctx.stroke();
      // 레일 위 이동대
      ctx.fillStyle = '#ff7eb3'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(f.x - 22, G.railY * H - 20, 44, 20, 8); ctx.fill(); ctx.stroke();
      // 잡은 인형
      if (st.held) { const size = dollSize(f.s); drawDollAt(st.held, f.x, st.tip + size * 0.62, size); }
      // 집게 (열림/닫힘 섞기)
      ctx.save(); ctx.translate(f.x, st.tip - ch); ctx.rotate(sway);
      const oImg = 'img/ui/claw-open.webp', cImg = 'img/ui/claw-close.webp';
      if (imgOk(oImg) && imgOk(cImg)) {
        const io = IMGCACHE[oImg].img, ic = IMGCACHE[cImg].img;
        const wo = ch * (io.naturalWidth / io.naturalHeight), wc = ch * (ic.naturalWidth / ic.naturalHeight);
        ctx.globalAlpha = st.open; ctx.drawImage(io, -wo / 2, 0, wo, ch);
        ctx.globalAlpha = 1 - st.open; ctx.drawImage(ic, -wc / 2, 0, wc, ch);
      } else { ctx.font = `${ch * 0.6}px serif`; ctx.textAlign = 'center'; ctx.fillText('🦾', 0, ch * 0.7); }
      ctx.restore();
    }
    function drawAim() {
      if (!(st.phase === 'move' || st.phase === 'count' || st.phase === 'ready')) return;
      const f = fp(st.u, st.v), size = dollSize(f.s);
      const sy = f.y - surfaceAt(st.u, st.v) * size * 0.85;
      // 조준선
      ctx.save();
      ctx.setLineDash([8, 8]); ctx.lineDashOffset = -T * 40;
      ctx.strokeStyle = 'rgba(255,79,154,.8)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(f.x, st.tip + 4); ctx.lineTo(f.x, sy); ctx.stroke();
      ctx.setLineDash([]);
      const r = size * 0.3 * (1 + Math.sin(T * 6) * 0.08);
      ctx.fillStyle = 'rgba(255,79,154,.18)'; ctx.strokeStyle = '#ff4f9a'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(f.x, sy, r, r * 0.34, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    function drawMinimap() {
      const mw = 132, mh = 104, mx = W - mw - 16, my = 16;
      ctx.save();
      ctx.fillStyle = 'rgba(255,255,255,.88)'; ctx.strokeStyle = boss ? '#f5b800' : '#ff8fbf'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.roundRect(mx, my, mw, mh, 16); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#7a6690'; ctx.font = '13px Jalnan, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('위에서 본 모습', mx + mw / 2, my + 17);
      const ix = mx + 10, iy = my + 24, iw = mw - 20, ih = mh - 32;
      ctx.fillStyle = boss ? '#efe2ff' : '#f3ecff'; ctx.beginPath(); ctx.roundRect(ix, iy, iw, ih, 8); ctx.fill();
      // 출구
      ctx.fillStyle = '#4a3560'; ctx.fillRect(ix + G.chute.u * iw - 9, iy + G.chute.v * ih - 7, 18, 14);
      dolls.forEach((o) => {
        if (o.gone || o === st.held) return;
        ctx.fillStyle = gradeRank(o.d.grade) <= 1 ? '#ffb300' : GRADE_INFO[o.d.grade].text;
        ctx.beginPath(); ctx.arc(ix + o.u * iw, iy + o.v * ih, gradeRank(o.d.grade) <= 2 ? 5 : 3.5, 0, Math.PI * 2); ctx.fill();
      });
      const cx = ix + st.u * iw, cy = iy + st.v * ih;
      ctx.strokeStyle = '#ff2d7a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.moveTo(cx - 12, cy); ctx.lineTo(cx + 12, cy); ctx.moveTo(cx, cy - 12); ctx.lineTo(cx, cy + 12); ctx.stroke();
      ctx.restore();
    }
    const sparks = Array.from({ length: 14 }, () => ({ x: Math.random() * W, y: Math.random() * H * 0.7, ph: Math.random() * 6, s: 3 + Math.random() * 4 }));
    function drawSparks() {
      ctx.save();
      sparks.forEach((k) => {
        const a = Math.max(0, Math.sin(T * 2 + k.ph));
        ctx.globalAlpha = a * 0.8; ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.moveTo(k.x, k.y - k.s * 2); ctx.lineTo(k.x + k.s * 0.5, k.y - k.s * 0.5); ctx.lineTo(k.x + k.s * 2, k.y);
        ctx.lineTo(k.x + k.s * 0.5, k.y + k.s * 0.5); ctx.lineTo(k.x, k.y + k.s * 2); ctx.lineTo(k.x - k.s * 0.5, k.y + k.s * 0.5);
        ctx.lineTo(k.x - k.s * 2, k.y); ctx.lineTo(k.x - k.s * 0.5, k.y - k.s * 0.5); ctx.closePath(); ctx.fill();
      });
      ctx.restore();
    }

    // ---------- 루프 ----------
    let alive = true, last = performance.now(), raf = 0, T = 0;
    function frame(now) {
      if (!alive) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now; T += dt;

      if (st.phase === 'move') {
        const du = input.r - input.l, dv = input.d - input.u;
        if (du || dv) {
          st.u = Math.max(0.04, Math.min(0.96, st.u + du * 0.42 * dt));
          st.v = Math.max(0.03, Math.min(0.97, st.v + dv * 0.5 * dt));
          st.sway = lerp(st.sway, -du * 0.06, 0.15);
          if (Math.random() < 0.15) SFX.move();
        } else st.sway = lerp(st.sway, 0, 0.1);
        st.tip = restTip(st.v);
        st.timer -= dt;
        const sec = Math.ceil(st.timer);
        if (st.timer <= 5 && sec !== st.lastTick && sec > 0) { st.lastTick = sec; SFX.click(); }
        if (st.timer <= 0) { st.timer = 0; big('시간 끝!', 900, 'fail'); grab(); }
      } else if (st.phase === 'down') {
        st.tip += H * 0.42 * dt; st.sway = lerp(st.sway, 0, 0.1);
        if (st.tip >= st.target) { st.tip = st.target; st.phase = 'close'; }
      } else if (st.phase === 'close') {
        st.open -= 2.2 * dt;
        if (st.open <= 0) { st.open = 0; decide(); st.phase = 'up'; say(st.result === 'miss' ? '허공을 잡았어요…' : '잡았다!'); }
      } else if (st.phase === 'up') {
        st.tip -= H * 0.3 * dt;
        const rest = restTip(st.v);
        if (st.result === 'slip' && st.held && st.tip < lerp(st.target, rest, 0.55)) {
          const o = st.held, f = fp(st.u, st.v);
          st.held = null; o.u = st.u; o.v = st.v; o.lift = 0; o.air = f.y - (st.tip + dollSize(f.s) * 0.62); o.vy = 0; o.falling = true;
          SFX.drop(); say('앗! 놓쳤어요');
        }
        if (st.tip <= rest) { st.tip = rest; st.phase = 'carry'; }
      } else if (st.phase === 'carry') {
        const dx = G.chute.u - st.u, dy = G.chute.v - st.v, dd = Math.hypot(dx, dy), sp = 0.55 * dt;
        if (dd <= sp) { st.u = G.chute.u; st.v = G.chute.v; st.phase = 'release'; }
        else { st.u += (dx / dd) * sp; st.v += (dy / dd) * sp; st.sway = lerp(st.sway, -Math.sign(dx) * 0.05, 0.1); }
        st.tip = restTip(st.v);
      } else if (st.phase === 'release') {
        st.open = Math.min(1, st.open + 2.5 * dt); st.sway = lerp(st.sway, 0, 0.1);
        if (st.held) {
          const o = st.held, f = fp(st.u, st.v);
          st.held = null; o.u = st.u; o.v = st.v; o.lift = 0; o.air = f.y - (st.tip + dollSize(f.s) * 0.62); o.vy = 0; o.falling = true; o.toChute = true;
          SFX.drop();
        }
        if (st.open >= 1 && !dolls.some((o) => o.falling && o.toChute)) {
          const w = dolls.find((o) => o.toChute && o.gone && !o.counted);
          if (w) w.counted = true;
          finish(st.result === 'win' && !!w, w ? w.d : null);
        }
      }

      // 떨어지는 인형
      dolls.forEach((o) => {
        if (!o.falling) return;
        o.vy += H * 2.2 * dt; o.air -= o.vy * dt;
        if (o.toChute) {
          if (o.air <= 0) { o.air = Math.max(o.air, -dollSize(fp(o.u, o.v).s) * 0.9); o.alpha -= dt * 4; if (o.alpha <= 0) { o.alpha = 0; o.gone = true; o.falling = false; } }
        } else {
          const f = fp(o.u, o.v), stand = (surfaceAt(o.u, o.v, o) - 0.05) * dollSize(f.s) * 0.85;
          if (o.air <= stand) { o.air = 0; o.lift = Math.max(0, stand / dollSize(f.s)); o.falling = false; }
        }
      });

      // 그리기
      ctx.clearRect(0, 0, W, H);
      if (imgOk(G.bg)) ctx.drawImage(IMGCACHE[G.bg].img, 0, 0, W, H);
      else { ctx.fillStyle = '#f3e6ff'; ctx.fillRect(0, 0, W, H); }
      drawSparks();
      const sorted = dolls.filter((o) => o !== st.held).sort((a, b) => a.v - b.v);
      sorted.filter((o) => o.v <= st.v + 0.02).forEach(drawDoll);
      drawAim();
      drawClaw();
      sorted.filter((o) => o.v > st.v + 0.02).forEach(drawDoll);
      drawMinimap();

      elNum.textContent = Math.ceil(st.timer);
      elBar.style.width = `${(st.timer / TIME) * 100}%`;
      elTimer.classList.toggle('hurry', st.phase === 'move' && st.timer <= 5);
      elTimer.classList.toggle('idle', st.phase !== 'move');
      raf = requestAnimationFrame(frame);
    }

    // ---------- 조작판 ----------
    ctrl.innerHTML = `
      <div class="console">
        <div class="dpad">
          <button class="dk up" data-k="u" aria-label="뒤로">▲<small>뒤로</small></button>
          <button class="dk left" data-k="l" aria-label="왼쪽">◀</button>
          <span class="dmid">🕹️</span>
          <button class="dk right" data-k="r" aria-label="오른쪽">▶</button>
          <button class="dk down" data-k="d" aria-label="앞으로">▼<small>앞으로</small></button>
        </div>
        <button class="grabbtn">잡기!</button>
      </div>
      <div class="crow">
        <button class="big start">${boss ? `${ICO('crown')} 보스 도전 시작!` : `${ICO('coin')} 코인 ${MACHINES.crane.cost}개 넣기`}</button>
        <button class="big lucky">${ICO('star')} 행운 찬스</button>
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

    fillPit();
    if (boss) say('전설의 인형이 기다려요! 기회는 3번 ✨');
    else if (!(p.pity >= 9)) say('코인을 넣으면 시작! 오른쪽 위 지도를 봐요');
    sync();
    raf = requestAnimationFrame(frame);
    return () => { alive = false; cancelAnimationFrame(raf); window.removeEventListener('keydown', key); window.removeEventListener('keyup', key); };
  };
})();
