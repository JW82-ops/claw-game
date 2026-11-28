// 저장 (플레이어별), 날짜, 효과음, 읽어주기
const SAVE_KEY = 'claw-daejakjeon-v1';
const PLAYERS = {
  jia: { name: '지아', sib: 'jian', sibCall: '언니', grade: '예비 1학년' },
  jian: { name: '지안', sib: 'jia', sibCall: '동생', grade: '3학년' },
};

function newPlayer() {
  return {
    coins: 5, bank: 0, day: '', col: {}, stats: {}, lvl: {}, streak: {}, wrong: {}, gstreak: 0,
    pity: 0, stars: 0, sets: {}, recent: [], boss: { week: '', passed: false, tries: 0, done: false },
    banker: 'mom', plays: 0,
  };
}

let S = { players: {} };
(function loadSave() {
  let d = null;
  try { d = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) { d = null; }
  if (d && d.players) S = d;
  for (const k of Object.keys(PLAYERS)) {
    S.players[k] = Object.assign(newPlayer(), S.players[k] || {});
    S.players[k].boss = Object.assign(newPlayer().boss, S.players[k].boss || {});
  }
})();
function save() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { /* 저장 불가 환경 */ }
}

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}
function weekKey() {
  const d = new Date();
  const monday = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7));
  return `${monday.getFullYear()}-${monday.getMonth() + 1}-${monday.getDate()}`;
}

const SFX = (() => {
  let ac = null;
  function ctx() {
    if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ac = null; } }
    if (ac && ac.state === 'suspended') ac.resume();
    return ac;
  }
  function tone(f, d, type = 'sine', v = 0.15, when = 0) {
    const a = ctx(); if (!a) return;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.value = f;
    const t = a.currentTime + when;
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(g).connect(a.destination);
    o.start(t); o.stop(t + d + 0.02);
  }
  return {
    click: () => tone(660, 0.08, 'triangle', 0.12),
    coin: () => { tone(988, 0.08, 'square', 0.06); tone(1319, 0.18, 'square', 0.06, 0.08); },
    good: () => [523, 659, 784].forEach((f, i) => tone(f, 0.16, 'triangle', 0.15, i * 0.1)),
    bad: () => { tone(330, 0.2, 'triangle', 0.12); tone(262, 0.3, 'triangle', 0.12, 0.16); },
    win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, 0.18, 'triangle', 0.15, i * 0.11)),
    move: () => tone(440, 0.03, 'square', 0.02),
    drop: () => tone(180, 0.18, 'sine', 0.15),
    cut: () => { tone(1500, 0.05, 'square', 0.05); tone(900, 0.05, 'square', 0.05, 0.05); },
  };
})();

function speak(text) {
  try {
    const s = window.speechSynthesis; if (!s) return;
    s.cancel();
    const m = new SpeechSynthesisUtterance(String(text).replace(/_{2,}/g, '빈칸'));
    m.lang = 'ko-KR'; m.rate = 0.95; m.pitch = 1.1;
    s.speak(m);
  } catch (e) { /* 읽어주기 미지원 */ }
}
