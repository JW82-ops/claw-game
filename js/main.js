// 화면 흐름과 UI
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let P = null; // 'jia' | 'jian'
const me = () => S.players[P];
let CUR = 'title';

// ---------- 공통 ----------
function toast(t, ms = 2200) {
  const el = $('#toast');
  el.textContent = t; el.classList.add('on');
  clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('on'), ms);
}
function openModal(node, opts = {}) {
  const m = $('#modal'), body = $('#modal .mbody');
  body.innerHTML = ''; body.appendChild(node);
  m.classList.remove('hidden');
  m.classList.toggle('wide', !!opts.wide);
  $('#modal .mclose').style.display = opts.noClose ? 'none' : '';
  m.onclose = opts.onClose || null;
}
function closeModal() {
  const m = $('#modal');
  m.classList.add('hidden');
  if (m.onclose) { const f = m.onclose; m.onclose = null; f(); }
}
function h(html) { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; }

function updateHud() {
  if (!P) return;
  const p = me();
  $('#hudCoins').textContent = p.coins;
  $('#hudStars').textContent = p.stars;
  $('#hudBank').textContent = p.bank;
  $('#hudName').textContent = PLAYERS[P].name;
  const av = $('#hudAvatar');
  av.innerHTML = '';
  av.appendChild(imgEl(IMG.face[P], 'av', P === 'jia' ? '🎀' : '🎹'));
}
function spendCoins(n) {
  const p = me();
  if (p.coins < n) {
    toast(`코인이 ${n - p.coins}개 부족해요! 엄마·아빠 은행에서 퀴즈를 풀어요 🏦`);
    SFX.bad();
    return false;
  }
  p.coins -= n; save(); updateHud(); SFX.coin();
  return true;
}
function addStar() { me().stars++; save(); updateHud(); }

function show(name) {
  if (MACHINE_STOP) { MACHINE_STOP(); MACHINE_STOP = null; }
  try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) { /* */ }
  CUR = name;
  $$('.screen').forEach((s) => s.classList.toggle('active', s.id === 'scr-' + name));
  $('#hud').classList.toggle('hidden', name === 'title' || name === 'select');
  $('#hudBack').textContent = name === 'lobby' ? '👭 바꾸기' : '◀ 오락실';
  const fn = RENDER[name]; if (fn) fn();
  updateHud();
  window.scrollTo(0, 0);
}

// ---------- 하루 시작: 출석 용돈 + 저금통 이자 ----------
function dailyCheck() {
  const p = me(), t = todayKey();
  if (p.day === t) return;
  const first = !p.day;
  p.day = t;
  let interest = 0;
  if (p.bank > 0) { interest = Math.max(1, Math.floor(p.bank * 0.1)); p.bank += interest; }
  p.coins += 3;
  save(); updateHud();
  const node = h(`<div class="daily">
    <div class="scene"></div>
    <h2>${first ? `${PLAYERS[P].name}, 인형뽑기 대작전에 온 걸 환영해!` : `${PLAYERS[P].name}, 오늘도 왔구나!`}</h2>
    <p>${ICO('gift')} 오늘의 출석 용돈 <b>${ICO('coin')} 3개</b></p>
    ${interest ? `<p>${ICO('piggy')} 저금통 이자 <b>+${interest}코인</b> (저금통에 ${p.bank}코인)</p>` : '<p class="sub">저금통에 코인을 넣어 두면 매일 이자가 붙어요!</p>'}
    <button class="big ok">좋아요!</button></div>`);
  setBg(node.querySelector('.scene'), IMG.scene.allowance);
  node.querySelector('.ok').onclick = closeModal;
  openModal(node);
  SFX.coin();
}

// ---------- 타이틀 / 선택 ----------
const RENDER = {};
RENDER.title = () => {
  setBg($('#titleBg'), IMG.title);
  const logo = $('#titleLogo');
  if (!FAILED.has(IMG.logo)) { logo.style.backgroundImage = `url("${IMG.logo}")`; logo.textContent = ''; } else logo.textContent = '인형뽑기 대작전';
};
RENDER.select = () => {
  setBg($('#scr-select'), 'img/bg/select.webp');
  $$('.pcard').forEach((b) => {
    const pi = b.querySelector('.pimg');
    if (!FAILED.has(IMG.body[b.dataset.p])) { pi.style.backgroundImage = `url("${IMG.body[b.dataset.p]}")`; pi.textContent = ''; }
    else pi.textContent = b.dataset.p === 'jia' ? '🎀' : '🎹';
    const p = S.players[b.dataset.p];
    b.querySelector('.pinfo').innerHTML = `${ICO('coin')} ${p.coins} &nbsp; ${ICO('shelf')} ${Object.keys(p.col).length}/${DOLLS.length}`;
  });
};

// ---------- 로비 ----------
const GAME_INFO = {
  crane: { type: '실력', color: 'pink', bg: 'img/bg/lobby.webp', line: '집게를 앞·뒤·좌·우로 움직여서 인형을 잡아요!',
    steps: [['coin', '코인 3개 넣기'], ['magnifier', '십자 버튼으로 위치 맞추기'], ['trophy', '잡기! 누르면 출구로 쏙']] },
  gacha: { type: '행운', color: 'purple', bg: 'img/bg/gacha.webp', line: '레버를 돌리면 캡슐이 데구르르! 뭐가 나올까?',
    steps: [['coin', '코인 2개 넣기'], ['star', '레버 돌리기'], ['gift', '캡슐을 톡! 눌러서 열기']] },
  string: { type: '타이밍', color: 'orange', bg: 'img/bg/string.webp', line: '움직이는 가위가 줄 위에 오면 싹둑!',
    steps: [['coin', '코인 2개 넣기'], ['heart', '갖고 싶은 상자 고르기'], ['trophy', '가위가 줄 위에서 싹둑!']] },
  boss: { type: '전설', color: 'gold', bg: 'img/bg/pit-boss.webp', line: 'SS·SSS 인형만 있는 전설의 기계! 주 1회!',
    steps: [['book', '어려운 퀴즈 3개 연속 정답'], ['crown', '집게 기회 3번'], ['chest', '전설 인형 손에 넣기']] },
};
let LOBBY_IDX = 0;
RENDER.lobby = () => {
  const p = me();
  if (p.boss.week !== weekKey()) { p.boss = { week: weekKey(), passed: false, tries: 0, done: false }; save(); }
  const wrap = $('#machineList'), dots = $('#slideDots');
  wrap.innerHTML = ''; dots.innerHTML = '';
  const ids = Object.keys(MACHINES);
  ids.forEach((id, i) => {
    const m = MACHINES[id], g = GAME_INFO[id];
    let cost = `${ICO('coin')} ${m.cost}개`, btn = '플레이!';
    if (id === 'boss') {
      cost = p.boss.done ? '완료' : p.boss.passed ? '통과!' : `${ICO('coin')} 3개`;
      btn = p.boss.done ? '다음 주에!' : p.boss.passed ? '보스 도전!' : '퀴즈 도전!';
    }
    const slide = h(`<div class="slide c-${g.color}">
      <div class="gcard">
        <div class="gtop"><span class="gtype">${g.type}</span><b class="gname">${m.name}</b></div>
        <img class="gmach" src="${IMG.machine[id]}" alt="">
        <p class="gline">${g.line}</p>
        <ol class="gsteps">${g.steps.map(([ic, t], k) => `<li><span class="gnum">${k + 1}</span>${ICO(ic)}<span>${t}</span></li>`).join('')}</ol>
        <div class="gfoot"><span class="gcost">${cost}</span><button class="big gplay" ${id === 'boss' && p.boss.done ? 'disabled' : ''}>${btn}</button></div>
      </div></div>`);
    slide.querySelector('.gplay').onclick = () => { SFX.click(); LOBBY_IDX = i; id === 'boss' ? openBoss() : openMachine(id); };
    wrap.appendChild(slide);
    const dot = h(`<button class="dot" aria-label="${m.name}"></button>`);
    dot.onclick = () => goSlide(i);
    dots.appendChild(dot);
  });
  const pity = $('#pityInfo');
  pity.textContent = p.pity >= 9 ? '다음 뽑기는 B등급 이상 보장!' : `${10 - p.pity}번 안에 B등급 이상이 꼭 나와요!`;
  requestAnimationFrame(() => goSlide(LOBBY_IDX, true));
};
function goSlide(i, instant) {
  const wrap = $('#machineList'), n = wrap.children.length;
  LOBBY_IDX = (i + n) % n;
  wrap.scrollTo({ left: LOBBY_IDX * wrap.clientWidth, behavior: instant ? 'auto' : 'smooth' });
  markSlide();
}
function markSlide() {
  const ids = Object.keys(MACHINES), id = ids[LOBBY_IDX];
  $$('#slideDots .dot').forEach((d, k) => d.classList.toggle('on', k === LOBBY_IDX));
  const sec = $('#scr-lobby');
  sec.style.backgroundImage = `linear-gradient(rgba(255,240,250,.25), rgba(255,240,250,.45)), url("${GAME_INFO[id].bg}")`;
  sec.dataset.c = GAME_INFO[id].color;
}
function bindCarousel() {
  const wrap = $('#machineList');
  let t = 0;
  wrap.addEventListener('scroll', () => {
    clearTimeout(t);
    t = setTimeout(() => {
      const i = Math.round(wrap.scrollLeft / wrap.clientWidth);
      if (i !== LOBBY_IDX) { LOBBY_IDX = i; markSlide(); SFX.move(); }
    }, 80);
  });
  $('.carr.prev').onclick = () => { SFX.click(); goSlide(LOBBY_IDX - 1); };
  $('.carr.next').onclick = () => { SFX.click(); goSlide(LOBBY_IDX + 1); };
  window.addEventListener('resize', () => CUR === 'lobby' && goSlide(LOBBY_IDX, true));
}

// ---------- 기계 화면 ----------
function openMachine(id, opts = {}) {
  show('machine');
  $('#machineTitle').textContent = MACHINES[id].name + (opts.boss ? ' ✨' : '');
  const stage = $('#machineStage'), ctrl = $('#machineCtrl');
  $('#scr-machine').dataset.m = id;
  stage.className = 'mstage ' + id;
  const big = id === 'crane' || id === 'boss';
  $('#machineTitle').style.display = big || id === 'string' ? 'none' : '';
  if (big) {
    stage.classList.add('is3d');
    try { MACHINE_STOP = window.startCrane25D(stage, ctrl, opts) || null; return; } catch (e) { console.warn('크레인 화면 오류, 기본 화면으로 전환', e); }
  }
  const starters = { crane: startCrane, gacha: startGacha, string: startString, boss: startCrane };
  MACHINE_STOP = starters[id](stage, ctrl, opts) || null;
}

// ---------- 레전드 보스: 퀴즈 3연속 ----------
function openBoss() {
  const p = me();
  if (p.boss.done) { toast('이번 주 보스 도전은 끝났어요. 다음 주 월요일에 다시 열려요!'); return; }
  if (p.boss.passed) { openMachine('boss', { boss: true }); return; }
  const cost = 3;
  const node = h(`<div class="bossgate">
    <div class="bossimg"></div>
    <h2>👑 레전드 보스 기계</h2>
    <p>어려운 퀴즈 <b>3개를 연속으로</b> 맞히면<br>SS·SSS 인형만 들어 있는 보스 기계에 도전할 수 있어요!</p>
    <p class="sub">도전할 때마다 코인 ${cost}개 · 일주일에 한 번 뽑을 수 있어요</p>
    <button class="big go">도전! (코인 ${cost}개)</button></div>`);
  setBg(node.querySelector('.bossimg'), IMG.machine.boss);
  node.querySelector('.go').onclick = () => {
    if (!spendCoins(cost)) return;
    closeModal();
    bossQuiz(0);
  };
  openModal(node);
}
function bossQuiz(n) {
  if (n >= 3) {
    me().boss.passed = true; save();
    SFX.win(); confetti();
    toast('🎉 퀴즈 3개 통과! 보스 기계에 도전하세요!', 3000);
    openMachine('boss', { boss: true });
    return;
  }
  const subj = pick(SUBJECTS).id;
  const q = pickQuestion(P, subj, P === 'jia' ? 2 : 3);
  const node = h(`<div class="qbox boss"><div class="qhead">👑 보스 퀴즈 ${n + 1} / 3 · ${q.subject}</div></div>`);
  node.appendChild(questionView(q, (choice, btn) => {
    const ok = String(choice) === String(q.answer);
    markChoices(node, q, btn);
    if (ok) { SFX.good(); setTimeout(() => { closeModal(); bossQuiz(n + 1); }, 900); }
    else {
      SFX.bad();
      const fb = h(`<div class="fb bad">아쉬워요! 정답은 <b>${q.answer}</b><br><small>${q.explain || ''}</small><br><button class="big">다음에 다시 도전할게요</button></div>`);
      fb.querySelector('button').onclick = () => { closeModal(); RENDER.lobby(); };
      node.appendChild(fb);
    }
  }));
  openModal(node, { noClose: true });
  if (q.readAloud) speak(q.question);
}

// ---------- 퀴즈 화면 공통 ----------
function questionView(q, onPick) {
  const v = h(`<div class="qview">
    <div class="qtext">${q.question} <button class="say" title="읽어주기">🔊</button></div>
    ${q.svg ? `<div class="qvis">${q.svg}</div>` : ''}
    ${q.vis ? `<div class="qvis">${q.vis}</div>` : ''}
    <div class="choices ${q.choices.length <= 2 ? 'two' : ''}"></div></div>`);
  v.querySelector('.say').onclick = () => speak(q.question + '. ' + q.choices.join(', '));
  const box = v.querySelector('.choices');
  q.choices.forEach((c) => {
    const b = document.createElement('button');
    b.className = 'choice'; b.textContent = c;
    b.onclick = () => { if (box.dataset.done) return; box.dataset.done = '1'; onPick(c, b); };
    box.appendChild(b);
  });
  return v;
}
function markChoices(root, q, picked) {
  $$('.choice', root).forEach((b) => {
    if (b.textContent === String(q.answer)) b.classList.add('right');
    else if (b === picked) b.classList.add('wrong');
    b.disabled = true;
  });
}

// ---------- 엄마·아빠 은행 ----------
let BANK_SUBJ = '섞어서';
RENDER.bank = () => {
  setBg($('#scr-bank'), IMG.bg.bank);
  const p = me();
  $$('.bankerbtn').forEach((b) => b.classList.toggle('on', b.dataset.b === p.banker));
  const chips = $('#subjChips');
  chips.innerHTML = '';
  [{ id: '섞어서', icon: -1 }, ...SUBJECTS].forEach((s) => {
    const b = h(`<button class="chip ${BANK_SUBJ === s.id ? 'on' : ''}"><span class="ic"></span>${s.id}</button>`);
    const ic = b.querySelector('.ic');
    if (s.icon >= 0) ic.appendChild(imgEl(subjSrc(s.icon), '', ['📖', '🔢', '🔤', '📜', '🔬', '💡'][s.icon]));
    else ic.textContent = '🎲';
    b.onclick = () => { BANK_SUBJ = s.id; SFX.click(); RENDER.bank(); };
    chips.appendChild(b);
  });
  nextQuestion();
};
function bankerFace(expr) {
  const p = me();
  const el = $('#bankerFace');
  el.innerHTML = '';
  el.appendChild(imgEl(exprSrc(p.banker, expr), 'face', p.banker === 'mom' ? '👩' : '🧔'));
  $('#bankerName').textContent = p.banker === 'mom' ? '엄마 은행' : '아빠 은행';
}
function nextQuestion() {
  const p = me();
  bankerFace(3);
  $('#bankerSay').textContent = pick(['문제 맞히면 코인 줄게!', '천천히 생각해 봐!', '할 수 있어!', '이번 문제는 뭘까?']);
  const q = pickQuestion(P, BANK_SUBJ);
  const lvl = p.lvl[q.subject] || 1;
  const card = $('#quizCard');
  card.innerHTML = '';
  card.appendChild(h(`<div class="qhead"><span>${q.subject}</span><span>${'⭐'.repeat(lvl)} 레벨 ${lvl}</span><span>🔥 ${p.gstreak}연속</span></div>`));
  card.appendChild(questionView(q, (choice, btn) => {
    const r = gradeAnswer(P, q, choice);
    markChoices(card, q, btn);
    updateHud();
    let html;
    if (r.ok) {
      SFX.good(); setTimeout(SFX.coin, 250);
      bankerFace(0);
      $('#bankerSay').textContent = pick(['정답! 최고야!', '와, 대단해!', '역시 우리 딸!', '맞았어! 코인 받아!']);
      html = `<div class="fb good">⭕ 정답! <b>+${r.coins}코인</b>${r.bonus ? ` · 🔥 5연속 보너스 <b>+${r.bonus}</b>` : ''}${r.levelUp ? `<br>⬆️ ${q.subject} 레벨 ${r.level}로 올라갔어요!` : ''}<br><small>${q.explain || ''}</small></div>`;
      flyCoins(r.coins + r.bonus);
    } else {
      SFX.bad();
      bankerFace(2);
      $('#bankerSay').textContent = pick(['괜찮아, 다시 해 보자!', '아깝다! 다음엔 맞힐 거야', '틀려도 괜찮아, 배우는 거야']);
      html = `<div class="fb bad">❌ 정답은 <b>${q.answer}</b><br><small>${q.explain || ''}</small>${r.levelDown ? '<br><small>조금 쉬운 문제로 연습해요</small>' : ''}</div>`;
    }
    const fb = h(html);
    const nb = h('<button class="big next">다음 문제 ▶</button>');
    nb.onclick = () => { SFX.click(); nextQuestion(); };
    fb.appendChild(nb);
    card.appendChild(fb);
    if (P === 'jia') speak(r.ok ? '정답!' : `정답은 ${q.answer}`);
  }));
  if (q.readAloud) setTimeout(() => speak(q.question), 300);
}
function flyCoins(n) {
  for (let i = 0; i < Math.min(n, 8); i++) {
    const c = h(`<div class="flycoin">${ICO('coin')}</div>`);
    c.style.left = 40 + Math.random() * 20 + '%';
    c.style.animationDelay = i * 0.08 + 's';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 1400);
  }
}

// ---------- 인형 획득 ----------
function reveal(d, opts = {}) {
  const p = me();
  const isNew = !p.col[d.id];
  p.col[d.id] = (p.col[d.id] || 0) + 1;
  if (opts.source !== '교환소') {
    if (gradeRank(d.grade) <= gradeRank('B')) p.pity = 0; else p.pity++;
  }
  // 세트 완성
  let setDone = null;
  const t = d.theme;
  if (!p.sets[t] && DOLLS.filter((x) => x.theme === t).every((x) => p.col[x.id])) {
    p.sets[t] = true; p.coins += 10; setDone = themeOf(t);
  }
  save(); updateHud();
  const big = gradeRank(d.grade) <= gradeRank('SS');
  const node = h(`<div class="reveal g-${d.grade}">
    ${d.grade === 'SSS' ? '<div class="scene sss"></div>' : ''}
    <div class="rtop">${isNew ? '<span class="new">NEW!</span>' : `<span class="dup">${p.col[d.id]}번째</span>`}</div>
    <div class="rdoll"></div>
    <div class="rname"></div>
    <div class="rtheme">${themeOf(d.theme).emoji} ${themeOf(d.theme).name} · ${GRADE_INFO[d.grade].label} 등급</div>
    <div class="fact">📚 <b>알고 있나요?</b><br>${d.fact}</div>
    ${setDone ? `<div class="setdone">🏆 ${setDone.name} 세트 완성! 보너스 <b>+10코인</b></div>` : ''}
    <button class="big ok">진열장에 넣기</button></div>`);
  node.querySelector('.rdoll').appendChild(dollEl(d, 'xl'));
  const nm = node.querySelector('.rname');
  nm.appendChild(gradePill(d.grade)); nm.appendChild(document.createTextNode(' ' + d.name));
  if (d.grade === 'SSS') setBg(node.querySelector('.scene'), IMG.scene.sss);
  node.querySelector('.ok').onclick = closeModal;
  openModal(node, { onClose: () => { if (CUR === 'lobby') RENDER.lobby(); } });
  if (big || setDone) { SFX.win(); confetti(); } else SFX.good();
  if (P === 'jia') speak(`${d.name}! ${d.grade} 등급!`);
}

// ---------- 진열장 ----------
RENDER.shelf = () => {
  setBg($('#scr-shelf'), IMG.bg.shelf);
  const p = me(), wrap = $('#shelfGrid');
  wrap.innerHTML = '';
  const owned = DOLLS.filter((d) => p.col[d.id]);
  $('#shelfCount').textContent = `${owned.length} / ${DOLLS.length}종 · 모두 ${Object.values(p.col).reduce((a, b) => a + b, 0)}개`;
  if (!owned.length) { wrap.appendChild(h('<p class="empty">아직 인형이 없어요. 오락실에서 뽑아 보세요! 🧸</p>')); return; }
  GRADES.forEach((g) => {
    const list = owned.filter((d) => d.grade === g);
    if (!list.length) return;
    const row = h(`<div class="shelfrow g-${g}"><div class="rowhead"></div><div class="rowitems"></div></div>`);
    row.querySelector('.rowhead').appendChild(gradePill(g));
    row.querySelector('.rowhead').appendChild(document.createTextNode(g === 'SSS' ? ' 명예의 전당' : ` ${GRADE_INFO[g].label} 등급`));
    list.forEach((d) => {
      const it = h(`<button class="slot"><span class="cnt">×${p.col[d.id]}</span><small>${d.name}</small></button>`);
      it.prepend(dollEl(d));
      it.onclick = () => showFact(d);
      row.querySelector('.rowitems').appendChild(it);
    });
    wrap.appendChild(row);
  });
};
function showFact(d) {
  const p = me();
  const node = h(`<div class="reveal small g-${d.grade}"><div class="rdoll"></div><div class="rname"></div>
    <div class="rtheme">${themeOf(d.theme).emoji} ${themeOf(d.theme).name}${p.col[d.id] ? ` · ${p.col[d.id]}개 가지고 있어요` : ''}</div>
    <div class="fact">📚 ${d.fact}</div></div>`);
  node.querySelector('.rdoll').appendChild(dollEl(d, 'xl'));
  const nm = node.querySelector('.rname'); nm.appendChild(gradePill(d.grade)); nm.appendChild(document.createTextNode(' ' + d.name));
  openModal(node);
  if (P === 'jia') speak(d.name + '. ' + d.fact);
}

// ---------- 도감 ----------
let BOOK_THEME = 'forest';
RENDER.book = () => {
  setBg($('#scr-book'), IMG.bg.book);
  const p = me();
  const tabs = $('#bookTabs'); tabs.innerHTML = '';
  THEMES.forEach((t) => {
    const n = DOLLS.filter((d) => d.theme === t.id && p.col[d.id]).length, tot = DOLLS.filter((d) => d.theme === t.id).length;
    const b = h(`<button class="chip ${BOOK_THEME === t.id ? 'on' : ''}">${t.emoji} ${t.name} <small>${n}/${tot}</small>${p.sets[t.id] ? ' 🏆' : ''}</button>`);
    b.onclick = () => { BOOK_THEME = t.id; SFX.click(); RENDER.book(); };
    tabs.appendChild(b);
  });
  const grid = $('#bookGrid'); grid.innerHTML = '';
  DOLLS.filter((d) => d.theme === BOOK_THEME).forEach((d) => {
    const has = !!p.col[d.id];
    const it = h(`<button class="slot ${has ? '' : 'locked'}"><small>${has ? d.name : '???'}</small></button>`);
    it.prepend(has ? dollEl(d) : h('<div class="doll lockph">❓</div>'));
    const gp = gradePill(d.grade); gp.classList.add('corner'); it.appendChild(gp);
    it.onclick = () => (has ? showFact(d) : toast('아직 못 찾은 인형이에요. 뽑아서 정체를 밝혀 보세요!'));
    grid.appendChild(it);
  });
  const total = Object.keys(p.col).length;
  $('#bookProgress').textContent = `도감 ${total} / ${DOLLS.length} (${Math.round((total / DOLLS.length) * 100)}%) · 테마 9종을 모두 모으면 +10코인!`;
};

// ---------- 교환소 ----------
RENDER.exchange = () => {
  setBg($('#scr-exchange'), IMG.bg.exchange);
  const p = me(), sib = PLAYERS[P].sib, wrap = $('#exList');
  $('#exSib').textContent = PLAYERS[P].sibCall;
  wrap.innerHTML = '';
  const dups = DOLLS.filter((d) => (p.col[d.id] || 0) >= 2).sort((a, b) => gradeRank(a.grade) - gradeRank(b.grade));
  if (!dups.length) { wrap.appendChild(h('<p class="empty">같은 인형이 2개 이상 있으면 여기서 바꾸거나 선물할 수 있어요!</p>')); return; }
  dups.forEach((d) => {
    const n = p.col[d.id];
    const row = h(`<div class="exrow"><div class="exinfo"><b></b><small>${n}개 가지고 있어요</small></div>
      <div class="exbtns">
        <button class="mini gift">🎁 ${PLAYERS[sib].name}에게 선물</button>
        <button class="mini merge" ${n < 3 || d.grade === 'SSS' ? 'disabled' : ''}>✨ 3개 합치기 → ${d.grade === 'SSS' ? '-' : GRADES[gradeRank(d.grade) - 1]}</button>
      </div></div>`);
    row.prepend(dollEl(d));
    const b = row.querySelector('.exinfo b'); b.appendChild(gradePill(d.grade)); b.appendChild(document.createTextNode(' ' + d.name));
    row.querySelector('.gift').onclick = () => {
      p.col[d.id]--; S.players[sib].col[d.id] = (S.players[sib].col[d.id] || 0) + 1;
      p.coins += 1; save(); updateHud(); SFX.good();
      toast(`${PLAYERS[sib].name}에게 ${d.name}을(를) 선물했어요! 착한 마음 보너스 +1코인 💝`);
      RENDER.exchange();
    };
    row.querySelector('.merge').onclick = () => {
      if (p.col[d.id] < 3 || d.grade === 'SSS') return;
      p.col[d.id] -= 3; save();
      const up = GRADES[gradeRank(d.grade) - 1];
      const nd = pick(DOLLS.filter((x) => x.grade === up));
      RENDER.exchange();
      reveal(nd, { source: '교환소' });
    };
    wrap.appendChild(row);
  });
};

// ---------- 저금통 ----------
function openPiggy() {
  const p = me();
  const node = h(`<div class="piggy">
    <div class="pig"></div>
    <h2>🐷 ${PLAYERS[P].name}의 저금통</h2>
    <div class="pigrow"><div>지갑<br>${ICO('coin')}<b class="w">${p.coins}</b></div><div>저금통<br>${ICO('piggy')}<b class="b">${p.bank}</b></div></div>
    <p class="sub">저금통에 넣어 두면 <b>매일 10% 이자</b>가 붙어요 (최소 1코인).<br>10코인을 넣으면 내일 11코인이 돼요!</p>
    <div class="crow"><button class="mini" data-a="in1">1개 넣기</button><button class="mini" data-a="in5">5개 넣기</button><button class="mini" data-a="inAll">모두 넣기</button></div>
    <div class="crow"><button class="mini" data-a="out1">1개 꺼내기</button><button class="mini" data-a="out5">5개 꺼내기</button><button class="mini" data-a="outAll">모두 꺼내기</button></div>
  </div>`);
  node.querySelector('.pig').appendChild(imgEl(icoSrc('piggy'), '', '🐷'));
  node.querySelectorAll('button[data-a]').forEach((b) => {
    b.onclick = () => {
      const a = b.dataset.a;
      let n = 0;
      if (a.startsWith('in')) { n = a === 'inAll' ? p.coins : Math.min(p.coins, +a.slice(2)); p.coins -= n; p.bank += n; }
      else { n = a === 'outAll' ? p.bank : Math.min(p.bank, +a.slice(3)); p.bank -= n; p.coins += n; }
      if (n) SFX.coin();
      save(); updateHud();
      node.querySelector('.w').textContent = p.coins; node.querySelector('.b').textContent = p.bank;
    };
  });
  openModal(node);
}

// ---------- 부모님 페이지 ----------
function openParent() {
  const a = R(6, 9), b = R(6, 9);
  const node = h(`<div class="parent"><h2>👨‍👩‍👧‍👧 부모님 확인</h2><p>${a} × ${b} = ?</p><input type="number" inputmode="numeric" class="pin"><p class="err"></p><button class="big">확인</button></div>`);
  const inp = node.querySelector('input');
  node.querySelector('button').onclick = () => {
    if (!inp.value) { node.querySelector('.err').textContent = '답을 입력해 주세요'; return; }
    if (+inp.value !== a * b) { node.querySelector('.err').textContent = '틀렸어요'; return; }
    parentReport();
  };
  inp.oninput = () => (node.querySelector('.err').textContent = '');
  openModal(node);
  setTimeout(() => inp.focus(), 50);
}
function parentReport() {
  const node = h('<div class="parent wide"><h2>📊 학습 리포트</h2><div class="rep"></div></div>');
  const rep = node.querySelector('.rep');
  Object.keys(PLAYERS).forEach((pid) => {
    const p = S.players[pid];
    const rows = [...SUBJECTS.map((s) => s.id)].map((s) => {
      const st = p.stats[s] || { c: 0, t: 0 };
      const pct = st.t ? Math.round((st.c / st.t) * 100) : 0;
      return `<tr><td>${s}</td><td>${st.c}/${st.t}</td><td><div class="bar"><i style="width:${pct}%"></i></div></td><td>${st.t ? pct + '%' : '-'}</td><td>Lv.${p.lvl[s] || 1}</td></tr>`;
    }).join('');
    const card = h(`<div class="repcard"><h3>${PLAYERS[pid].name} (${PLAYERS[pid].grade})</h3>
      <p>코인 ${p.coins} · 🐷 저금통 ${p.bank} · ⭐ 행운별 ${p.stars} · 🧸 도감 ${Object.keys(p.col).length}/${DOLLS.length} · 🎮 뽑기 ${p.plays}회</p>
      <table>${rows}</table>
      <div class="crow"><button class="mini add">🎁 용돈 +10코인</button><button class="mini reset">처음부터 다시</button></div></div>`);
    card.querySelector('.add').onclick = () => { p.coins += 10; save(); toast(`${PLAYERS[pid].name}에게 10코인을 줬어요`); parentReport(); };
    card.querySelector('.reset').onclick = () => {
      if (!confirm(`${PLAYERS[pid].name}의 기록을 모두 지울까요? 되돌릴 수 없어요.`)) return;
      S.players[pid] = newPlayer(); save(); parentReport();
    };
    rep.appendChild(card);
  });
  openModal(node, { wide: true });
}

// ---------- 꽃가루 ----------
function confetti() {
  const cv = $('#confetti'), ctx = cv.getContext('2d');
  cv.width = innerWidth; cv.height = innerHeight;
  const cols = ['#ff7eb3', '#ffd36e', '#7ee8fa', '#b388ff', '#7fe0b5'];
  const ps = Array.from({ length: 120 }, () => ({ x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * 0.5, vx: (Math.random() - 0.5) * 3, vy: 2 + Math.random() * 3, r: 4 + Math.random() * 5, c: pick(cols), a: Math.random() * 6 }));
  let f = 0;
  (function tick() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ps.forEach((p) => { p.x += p.vx; p.y += p.vy; p.a += 0.1; ctx.fillStyle = p.c; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.6); ctx.restore(); });
    if (f++ < 200) requestAnimationFrame(tick); else ctx.clearRect(0, 0, cv.width, cv.height);
  })();
}

// ---------- 시작 ----------
function bind() {
  bindCarousel();
  $('#btnStart').onclick = () => { SFX.click(); show('select'); };
  $('#btnParent').onclick = () => { SFX.click(); openParent(); };
  $$('.pcard').forEach((b) => (b.onclick = () => { SFX.click(); P = b.dataset.p; show('lobby'); dailyCheck(); }));
  $('#hudBack').onclick = () => { SFX.click(); show(CUR === 'lobby' ? 'select' : 'lobby'); };
  $('#hudPiggy').onclick = () => { SFX.click(); openPiggy(); };
  $$('[data-go]').forEach((b) => (b.onclick = () => { SFX.click(); show(b.dataset.go); }));
  $$('.bankerbtn').forEach((b) => (b.onclick = () => { me().banker = b.dataset.b; save(); SFX.click(); RENDER.bank(); }));
  $('#modal .mclose').onclick = closeModal;
  $('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal' && $('#modal .mclose').style.display !== 'none') closeModal(); });
}

window.addEventListener('DOMContentLoaded', () => {
  bind();
  $('#loading').classList.add('on');
  preloadAll(DOLLS.map(dollSrc), 8000).then(() => {
    $('#loading').classList.remove('on');
    show('title');
  });
});
