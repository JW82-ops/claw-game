// 퀴즈 엔진: 문제은행 + 수학 자동 출제 + 난이도 조절
const SUBJECTS = [
  { id: '국어', icon: 0 }, { id: '수학', icon: 1 }, { id: '영어', icon: 2 },
  { id: '역사', icon: 3 }, { id: '과학', icon: 4 }, { id: '상식', icon: 5 },
];
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function fill4(ans, extra, gen) {
  const set = new Set([String(ans)]);
  extra.forEach((e) => set.size < 4 && set.add(String(e)));
  let g = 0;
  while (set.size < 4 && g++ < 60) set.add(String(gen()));
  return shuffle([...set]);
}
function numChoices(ans, spread = 3, min = 0) {
  return fill4(ans, [], () => {
    const v = ans + R(1, spread) * (Math.random() < 0.5 ? -1 : 1);
    return v >= min ? v : ans + R(1, spread);
  });
}

function clockSVG(h, m) {
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
  const hand = (a, l, w, c) => {
    const r = (a * Math.PI) / 180;
    return `<line x1="50" y1="50" x2="${50 + l * Math.sin(r)}" y2="${50 - l * Math.cos(r)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  };
  let nums = '';
  for (let i = 1; i <= 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    nums += `<text x="${50 + 37 * Math.sin(a)}" y="${50 - 37 * Math.cos(a) + 4}" font-size="11" text-anchor="middle" fill="#5a3d6e">${i}</text>`;
  }
  return `<svg viewBox="0 0 100 100" class="qsvg"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#ff8fb8" stroke-width="4"/>${nums}${hand(ha, 22, 5, '#4a3a6a')}${hand(ma, 33, 3, '#ff5d8f')}<circle cx="50" cy="50" r="3.5" fill="#4a3a6a"/></svg>`;
}
function pizzaSVG(n, k) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a1 = (i / n) * 2 * Math.PI - Math.PI / 2, a2 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
    const x1 = 50 + 45 * Math.cos(a1), y1 = 50 + 45 * Math.sin(a1), x2 = 50 + 45 * Math.cos(a2), y2 = 50 + 45 * Math.sin(a2);
    s += `<path d="M50 50 L${x1} ${y1} A45 45 0 0 1 ${x2} ${y2} Z" fill="${i < k ? '#ffb347' : '#fff3d6'}" stroke="#c98b4a" stroke-width="2"/>`;
  }
  return `<svg viewBox="0 0 100 100" class="qsvg">${s}</svg>`;
}
// 숫자 뒤 조사 (받침 있는 숫자: 0 1 3 6 7 8)
const jo = (n, withB, noB) => `${n}${'013678'.includes(String(n).slice(-1)) ? withB : noB}`;
const apples = (n, e = '🍎') => `<span class="objs">${e.repeat(n)}</span>`;

// 수학 자동 출제
const MATH = {
  jia: {
    1: [
      () => { const a = R(1, 6), b = R(1, 10 - a); return { q: `${a} + ${b} = ?`, vis: `${apples(a)} <b>+</b> ${apples(b)}`, a: a + b, c: numChoices(a + b, 2, 0), e: `${a}에 ${jo(b, '을', '를')} 더하면 ${a + b}!` }; },
      () => { const a = R(3, 10), b = R(1, a - 1); return { q: `${a} - ${b} = ?`, vis: `${apples(a, '🍓')} 에서 ${b}개를 먹었어요`, a: a - b, c: numChoices(a - b, 2, 0), e: `${a}개에서 ${b}개를 빼면 ${a - b}개 남아요.` }; },
      () => { let a = R(1, 20), b = R(1, 20); while (b === a) b = R(1, 20); return { q: '더 큰 수는 어느 것일까요?', a: Math.max(a, b), c: shuffle([String(a), String(b)]), e: `${jo(Math.max(a, b), '이', '가')} ${Math.min(a, b)}보다 커요.` }; },
    ],
    2: [
      () => { const a = R(5, 12), b = R(3, 20 - a); return { q: `${a} + ${b} = ?`, a: a + b, c: numChoices(a + b, 3, 0), e: `${a} + ${b} = ${a + b}` }; },
      () => { const a = R(11, 20), b = R(2, 9); return { q: `${a} - ${b} = ?`, a: a - b, c: numChoices(a - b, 3, 0), e: `${a} - ${b} = ${a - b}` }; },
      () => { const n = R(4, 10), a = R(1, n - 1); return { q: `${jo(n, '은', '는')} ${jo(a, '과', '와')} 몇으로 가를 수 있을까요?`, vis: apples(n, '⭐'), a: n - a, c: numChoices(n - a, 2, 0), e: `${jo(a, '과', '와')} ${jo(n - a, '을', '를')} 더하면 ${jo(n, '이', '가')} 돼요.` }; },
    ],
    3: [
      () => { const h = R(1, 12), m = pick([0, 30]); const ans = m ? `${h}시 30분` : `${h}시`; const h2 = (h % 12) + 1; return { q: '시계는 몇 시일까요?', svg: clockSVG(h, m), a: ans, c: fill4(ans, [m ? `${h}시` : `${h}시 30분`, m ? `${h2}시 30분` : `${h2}시`, `${h2}시`], () => `${R(1, 12)}시`), e: m ? '긴바늘이 6을 가리키면 30분이에요.' : '긴바늘이 12를 가리키면 정각이에요.' }; },
      () => { const step = pick([1, 2, 5, 10]), s = R(1, 5) * (step === 10 ? 10 : 1); const seq = [s, s + step, s + 2 * step]; return { q: `규칙을 찾아요! ${seq.join(', ')}, ?`, a: s + 3 * step, c: numChoices(s + 3 * step, step === 1 ? 2 : step, 0), e: `${step}씩 커지고 있어요.` }; },
      () => { const a = R(10, 15), b = R(3, 5); return { q: `${a} + ${b} = ?`, a: a + b, c: numChoices(a + b, 3, 0), e: `${a} + ${b} = ${a + b}` }; },
    ],
  },
  jian: {
    1: [
      () => { const a = R(2, 9), b = R(2, 9); return { q: `${a} × ${b} = ?`, a: a * b, c: fill4(a * b, [a * (b + 1), a * (b - 1), (a + 1) * b].filter((v) => v > 0), () => a * b + R(-5, 5)), e: `구구단 ${a}단: ${a} × ${b} = ${a * b}` }; },
      () => { const a = R(120, 480), b = R(110, 480); return { q: `${a} + ${b} = ?`, a: a + b, c: fill4(a + b, [a + b + 10, a + b - 10, a + b + 100], () => a + b + R(-20, 20)), e: `${a} + ${b} = ${a + b}` }; },
    ],
    2: [
      () => { const a = R(310, 950), b = R(115, a - 100); return { q: `${a} - ${b} = ?`, a: a - b, c: fill4(a - b, [a - b + 10, a - b - 10, a - b + 100], () => a - b + R(-20, 20)), e: `${a} - ${b} = ${a - b} (받아내림을 조심!)` }; },
      () => { const b = R(2, 9), q = R(2, 9); return { q: `${b * q} ÷ ${b} = ?`, a: q, c: numChoices(q, 3, 1), e: `${b} × ${q} = ${b * q} 이니까 ${b * q} ÷ ${b} = ${q}` }; },
      () => { const m = R(2, 10) * 5; return { q: `1시간 ${m}분은 모두 몇 분일까요?`, a: `${60 + m}분`, c: fill4(`${60 + m}분`, [`${100 + m}분`, `${m + 1}분`, `${50 + m}분`], () => `${60 + m + R(-15, 15)}분`), e: `1시간은 60분! 60 + ${m} = ${60 + m}분` }; },
    ],
    3: [
      () => { const a = R(12, 49), b = R(3, 9); return { q: `${a} × ${b} = ?`, a: a * b, c: fill4(a * b, [a * b + b, a * b - b, a * b + 10], () => a * b + R(-12, 12)), e: `${a} × ${b} = ${a * b}` }; },
      () => {
        const n = R(3, 8), k = R(1, n - 1), ans = `${k}/${n}`;
        return { q: `피자를 똑같이 ${n}조각으로 나눴어요. 색칠한 부분은 전체의 얼마일까요?`, svg: pizzaSVG(n, k), a: ans, c: fill4(ans, [`${n}/${k}`, `${k}/${n + 1}`, k < n - 1 ? `${k + 1}/${n}` : `${k - 1 || 1}/${n}`], () => `${R(1, 7)}/${R(2, 9)}`), e: `${n}조각 중 ${k}조각이니까 ${k}/${n} (${n}분의 ${k})` };
      },
      () => {
        if (Math.random() < 0.5) { const m = R(1, 9), c = R(1, 99); return { q: `${m}m ${c}cm는 몇 cm일까요?`, a: `${m * 100 + c}cm`, c: fill4(`${m * 100 + c}cm`, [`${m * 10 + c}cm`, `${m + c}cm`, `${m * 1000 + c}cm`], () => `${m * 100 + c + R(-9, 9)}cm`), e: `1m = 100cm 이니까 ${m}m = ${m * 100}cm` }; }
        const c = R(2, 15), mm = R(1, 9); return { q: `${c}cm ${mm}mm는 몇 mm일까요?`, a: `${c * 10 + mm}mm`, c: fill4(`${c * 10 + mm}mm`, [`${c * 100 + mm}mm`, `${c + mm}mm`, `${c * 10 + mm + 10}mm`], () => `${c * 10 + mm + R(-5, 5)}mm`), e: `1cm = 10mm 이니까 ${c}cm = ${c * 10}mm` };
      },
    ],
  },
};

function mathQuestion(pid, lvl) {
  const gens = MATH[pid][lvl] || MATH[pid][1];
  const g = pick(gens)();
  return {
    id: `math-${Date.now()}-${R(0, 9999)}`, subject: '수학', level: lvl,
    question: g.q, vis: g.vis || '', svg: g.svg || '', choices: g.c.map(String), answer: String(g.a),
    explain: g.e, readAloud: pid === 'jia',
  };
}

function pickQuestion(pid, subj, forceLevel) {
  const p = S.players[pid];
  if (subj === '섞어서') subj = pick(SUBJECTS).id;
  const lvl = forceLevel || p.lvl[subj] || 1;
  if (subj === '수학') return mathQuestion(pid, lvl);
  const pool = (window.QUIZ[pid] || []).filter((q) => q.subject === subj);
  if (!pool.length) return mathQuestion(pid, lvl);
  let cand = pool.filter((q) => q.level <= lvl && !p.recent.includes(q.id));
  if (!cand.length) {
    p.recent = p.recent.filter((id) => !pool.some((q) => q.id === id));
    cand = pool.filter((q) => q.level <= lvl);
    if (!cand.length) cand = pool;
  }
  const top = cand.filter((q) => q.level === Math.max(...cand.map((x) => x.level)));
  const q = Math.random() < 0.7 && top.length ? pick(top) : pick(cand);
  p.recent.push(q.id);
  if (p.recent.length > 60) p.recent.shift();
  return Object.assign({}, q, { choices: shuffle([...q.choices]) });
}

// 정답 처리: 코인 계산, 난이도 조절, 기록
function gradeAnswer(pid, q, choice) {
  const p = S.players[pid];
  const s = q.subject;
  const ok = String(choice) === String(q.answer);
  p.stats[s] = p.stats[s] || { c: 0, t: 0 };
  p.stats[s].t++;
  let coins = 0, levelUp = false, levelDown = false, bonus = 0;
  if (ok) {
    p.stats[s].c++;
    p.streak[s] = (p.streak[s] || 0) + 1;
    p.wrong[s] = 0;
    p.gstreak++;
    coins = q.level || 1;
    if (p.gstreak % 5 === 0) bonus = 3;
    if (p.streak[s] >= 3 && (p.lvl[s] || 1) < 3) { p.lvl[s] = (p.lvl[s] || 1) + 1; p.streak[s] = 0; levelUp = true; }
  } else {
    p.streak[s] = 0;
    p.gstreak = 0;
    p.wrong[s] = (p.wrong[s] || 0) + 1;
    if (p.wrong[s] >= 2 && (p.lvl[s] || 1) > 1) { p.lvl[s]--; p.wrong[s] = 0; levelDown = true; }
  }
  p.coins += coins + bonus;
  save();
  return { ok, coins, bonus, levelUp, levelDown, level: p.lvl[s] || 1 };
}
