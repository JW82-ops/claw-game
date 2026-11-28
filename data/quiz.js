window.QUIZ = {
 "meta": {
  "game": "인형뽑기 대작전",
  "version": 1,
  "note": "choices의 첫 번째가 정답(answer). 게임에서 보기 순서를 섞어서 보여줌. 수학은 math 규칙으로 무한 자동 출제.",
  "levels": "1 쉬움 · 2 보통 · 3 도전 (연속 정답 시 레벨 상승)",
  "coins": {
   "1": 1,
   "2": 2,
   "3": 3,
   "streakBonus": "5연속 정답마다 +3"
  }
 },
 "math": {
  "jia": [
   {
    "level": 1,
    "type": "add",
    "range": [
     1,
     10
    ],
    "desc": "10 이하 덧셈 (예: 3+4)",
    "visual": "사과 그림으로 세기"
   },
   {
    "level": 1,
    "type": "sub",
    "range": [
     1,
     10
    ],
    "desc": "10 이하 뺄셈, 답은 0 이상"
   },
   {
    "level": 1,
    "type": "compare",
    "range": [
     1,
     20
    ],
    "desc": "더 큰 수 고르기"
   },
   {
    "level": 2,
    "type": "add",
    "range": [
     1,
     20
    ],
    "desc": "20 이하 덧셈 (받아올림 포함)"
   },
   {
    "level": 2,
    "type": "sub",
    "range": [
     1,
     20
    ],
    "desc": "20 이하 뺄셈"
   },
   {
    "level": 2,
    "type": "split",
    "range": [
     2,
     10
    ],
    "desc": "수 가르기 (7은 3과 ?)"
   },
   {
    "level": 3,
    "type": "clock",
    "desc": "정각·30분 시계 읽기"
   },
   {
    "level": 3,
    "type": "pattern",
    "desc": "규칙 찾기 (2,4,6,?)"
   }
  ],
  "jian": [
   {
    "level": 1,
    "type": "times",
    "range": [
     2,
     9
    ],
    "desc": "구구단"
   },
   {
    "level": 1,
    "type": "add",
    "range": [
     100,
     999
    ],
    "desc": "세 자리 덧셈"
   },
   {
    "level": 2,
    "type": "sub",
    "range": [
     100,
     999
    ],
    "desc": "세 자리 뺄셈 (받아내림)"
   },
   {
    "level": 2,
    "type": "div",
    "range": [
     2,
     9
    ],
    "desc": "곱셈구구 범위 나눗셈 (24÷6)"
   },
   {
    "level": 2,
    "type": "time",
    "desc": "시각과 시간 (1시간 20분 = ?분)"
   },
   {
    "level": 3,
    "type": "mul2",
    "desc": "두 자리 × 한 자리 (23×4)"
   },
   {
    "level": 3,
    "type": "fraction",
    "desc": "분수 기초 (피자 4조각 중 1조각 = 1/4)"
   },
   {
    "level": 3,
    "type": "length",
    "desc": "길이 단위 (1m = ?cm, 1cm = ?mm)"
   }
  ]
 },
 "jia": [
  {
   "id": "jia-kor-001",
   "subject": "국어",
   "level": 1,
   "question": "'사과'의 첫 글자는 무엇일까요?",
   "choices": [
    "사",
    "과",
    "가",
    "소"
   ],
   "answer": "사",
   "explain": "사-과, 첫 글자는 '사'예요.",
   "readAloud": true
  },
  {
   "id": "jia-kor-002",
   "subject": "국어",
   "level": 1,
   "question": "멍멍 짖는 동물은 무엇일까요?",
   "choices": [
    "강아지",
    "고양이",
    "토끼",
    "병아리"
   ],
   "answer": "강아지",
   "explain": "강아지는 멍멍 짖어요.",
   "readAloud": true
  },
  {
   "id": "jia-kor-003",
   "subject": "국어",
   "level": 1,
   "question": "'나비'에서 'ㄴ'으로 시작하는 글자는?",
   "choices": [
    "나",
    "비",
    "다",
    "바"
   ],
   "answer": "나",
   "explain": "'나'는 ㄴ과 ㅏ가 만났어요.",
   "readAloud": true
  },
  {
   "id": "jia-kor-004",
   "subject": "국어",
   "level": 2,
   "question": "받침이 있는 글자는 어느 것일까요?",
   "choices": [
    "달",
    "가",
    "나",
    "바"
   ],
   "answer": "달",
   "explain": "'달'에는 받침 ㄹ이 있어요.",
   "readAloud": true
  },
  {
   "id": "jia-kor-005",
   "subject": "국어",
   "level": 1,
   "question": "'엄마'를 바르게 쓴 것은?",
   "choices": [
    "엄마",
    "엄머",
    "암마",
    "얼마"
   ],
   "answer": "엄마",
   "explain": "엄-마, 바르게 썼어요.",
   "readAloud": true
  },
  {
   "id": "jia-kor-006",
   "subject": "국어",
   "level": 1,
   "question": "'크다'의 반대말은?",
   "choices": [
    "작다",
    "길다",
    "높다",
    "많다"
   ],
   "answer": "작다",
   "explain": "큰 것의 반대는 작은 것!",
   "readAloud": true
  },
  {
   "id": "jia-kor-007",
   "subject": "국어",
   "level": 2,
   "question": "아침에 할머니께 드리는 인사로 알맞은 것은?",
   "choices": [
    "안녕히 주무셨어요?",
    "잘 자!",
    "배고파!",
    "잘 가!"
   ],
   "answer": "안녕히 주무셨어요?",
   "explain": "어른께는 높여서 인사해요.",
   "readAloud": true
  },
  {
   "id": "jia-kor-008",
   "subject": "국어",
   "level": 1,
   "question": "'ㄱ' 바로 다음에 오는 자음은?",
   "choices": [
    "ㄴ",
    "ㄷ",
    "ㄹ",
    "ㅁ"
   ],
   "answer": "ㄴ",
   "explain": "ㄱ, ㄴ, ㄷ, ㄹ… 순서예요.",
   "readAloud": true
  },
  {
   "id": "jia-kor-009",
   "subject": "국어",
   "level": 2,
   "question": "'ㄱ'과 'ㅏ'를 합치면 어떤 글자가 될까요?",
   "choices": [
    "가",
    "거",
    "고",
    "구"
   ],
   "answer": "가",
   "explain": "ㄱ + ㅏ = 가",
   "readAloud": true
  },
  {
   "id": "jia-kor-010",
   "subject": "국어",
   "level": 1,
   "question": "노랗고 길쭉한 과일 '바나나'를 바르게 쓴 것은?",
   "choices": [
    "바나나",
    "바나니",
    "버나나",
    "바내나"
   ],
   "answer": "바나나",
   "explain": "바-나-나!",
   "readAloud": true
  },
  {
   "id": "jia-kor-011",
   "subject": "국어",
   "level": 1,
   "question": "'하늘'은 몇 글자일까요?",
   "choices": [
    "2글자",
    "1글자",
    "3글자",
    "4글자"
   ],
   "answer": "2글자",
   "explain": "하-늘, 두 글자예요.",
   "readAloud": true
  },
  {
   "id": "jia-kor-012",
   "subject": "국어",
   "level": 1,
   "question": "'덥다'의 반대말은?",
   "choices": [
    "춥다",
    "크다",
    "밝다",
    "높다"
   ],
   "answer": "춥다",
   "explain": "여름은 덥고 겨울은 추워요.",
   "readAloud": true
  },
  {
   "id": "jia-kor-013",
   "subject": "국어",
   "level": 1,
   "question": "'고마워'라고 말하기 좋은 때는?",
   "choices": [
    "선물을 받았을 때",
    "넘어졌을 때",
    "졸릴 때",
    "화가 날 때"
   ],
   "answer": "선물을 받았을 때",
   "explain": "도움이나 선물을 받으면 고맙다고 해요.",
   "readAloud": true
  },
  {
   "id": "jia-kor-014",
   "subject": "국어",
   "level": 2,
   "question": "다음 중 모음은 어느 것일까요?",
   "choices": [
    "ㅏ",
    "ㄱ",
    "ㄴ",
    "ㅁ"
   ],
   "answer": "ㅏ",
   "explain": "ㅏ, ㅑ, ㅓ, ㅕ… 는 모음이에요.",
   "readAloud": true
  },
  {
   "id": "jia-kor-015",
   "subject": "국어",
   "level": 2,
   "question": "'물고기'에 들어 있지 않은 글자는?",
   "choices": [
    "불",
    "물",
    "고",
    "기"
   ],
   "answer": "불",
   "explain": "물-고-기에는 '불'이 없어요.",
   "readAloud": true
  },
  {
   "id": "jia-eng-001",
   "subject": "영어",
   "level": 1,
   "question": "'apple'은 무엇일까요?",
   "choices": [
    "사과",
    "바나나",
    "포도",
    "딸기"
   ],
   "answer": "사과",
   "explain": "apple = 사과",
   "readAloud": true
  },
  {
   "id": "jia-eng-002",
   "subject": "영어",
   "level": 1,
   "question": "'cat'은 어떤 동물일까요?",
   "choices": [
    "고양이",
    "강아지",
    "토끼",
    "곰"
   ],
   "answer": "고양이",
   "explain": "cat = 고양이, 야옹!",
   "readAloud": true
  },
  {
   "id": "jia-eng-003",
   "subject": "영어",
   "level": 1,
   "question": "'dog'은 어떤 동물일까요?",
   "choices": [
    "강아지",
    "고양이",
    "돼지",
    "오리"
   ],
   "answer": "강아지",
   "explain": "dog = 강아지, 멍멍!",
   "readAloud": true
  },
  {
   "id": "jia-eng-004",
   "subject": "영어",
   "level": 1,
   "question": "빨간색은 영어로?",
   "choices": [
    "red",
    "blue",
    "yellow",
    "green"
   ],
   "answer": "red",
   "explain": "red = 빨간색",
   "readAloud": true
  },
  {
   "id": "jia-eng-005",
   "subject": "영어",
   "level": 1,
   "question": "숫자 3은 영어로?",
   "choices": [
    "three",
    "two",
    "four",
    "five"
   ],
   "answer": "three",
   "explain": "one, two, three!",
   "readAloud": true
  },
  {
   "id": "jia-eng-006",
   "subject": "영어",
   "level": 1,
   "question": "'Hello'는 무슨 뜻일까요?",
   "choices": [
    "안녕",
    "잘 자",
    "고마워",
    "미안해"
   ],
   "answer": "안녕",
   "explain": "Hello = 안녕!",
   "readAloud": true
  },
  {
   "id": "jia-eng-007",
   "subject": "영어",
   "level": 1,
   "question": "'Thank you'는 무슨 뜻일까요?",
   "choices": [
    "고마워",
    "안녕",
    "미안해",
    "잘 가"
   ],
   "answer": "고마워",
   "explain": "Thank you = 고마워요",
   "readAloud": true
  },
  {
   "id": "jia-eng-008",
   "subject": "영어",
   "level": 1,
   "question": "알파벳 A 다음에 오는 글자는?",
   "choices": [
    "B",
    "C",
    "D",
    "Z"
   ],
   "answer": "B",
   "explain": "A, B, C, D…",
   "readAloud": true
  },
  {
   "id": "jia-eng-009",
   "subject": "영어",
   "level": 2,
   "question": "'sun'은 무엇일까요?",
   "choices": [
    "해",
    "달",
    "별",
    "구름"
   ],
   "answer": "해",
   "explain": "sun = 해, moon = 달",
   "readAloud": true
  },
  {
   "id": "jia-eng-010",
   "subject": "영어",
   "level": 1,
   "question": "'fish'는 무엇일까요?",
   "choices": [
    "물고기",
    "새",
    "개구리",
    "말"
   ],
   "answer": "물고기",
   "explain": "fish = 물고기",
   "readAloud": true
  },
  {
   "id": "jia-eng-011",
   "subject": "영어",
   "level": 1,
   "question": "'blue'는 무슨 색일까요?",
   "choices": [
    "파란색",
    "빨간색",
    "노란색",
    "검은색"
   ],
   "answer": "파란색",
   "explain": "blue = 파란색",
   "readAloud": true
  },
  {
   "id": "jia-eng-012",
   "subject": "영어",
   "level": 1,
   "question": "'one'은 숫자 몇일까요?",
   "choices": [
    "1",
    "2",
    "3",
    "10"
   ],
   "answer": "1",
   "explain": "one = 1",
   "readAloud": true
  },
  {
   "id": "jia-eng-013",
   "subject": "영어",
   "level": 1,
   "question": "'mom'은 누구일까요?",
   "choices": [
    "엄마",
    "아빠",
    "언니",
    "할머니"
   ],
   "answer": "엄마",
   "explain": "mom = 엄마, dad = 아빠",
   "readAloud": true
  },
  {
   "id": "jia-eng-014",
   "subject": "영어",
   "level": 2,
   "question": "'bear'는 어떤 동물일까요?",
   "choices": [
    "곰",
    "새",
    "벌",
    "사자"
   ],
   "answer": "곰",
   "explain": "bear = 곰",
   "readAloud": true
  },
  {
   "id": "jia-eng-015",
   "subject": "영어",
   "level": 2,
   "question": "자기 전에 하는 인사 'Good night'의 뜻은?",
   "choices": [
    "잘 자",
    "좋은 아침",
    "배고파",
    "안녕히 가세요"
   ],
   "answer": "잘 자",
   "explain": "Good night = 잘 자요",
   "readAloud": true
  },
  {
   "id": "jia-gen-001",
   "subject": "상식",
   "level": 1,
   "question": "횡단보도는 신호등이 무슨 색일 때 건너요?",
   "choices": [
    "초록불",
    "빨간불",
    "노란불",
    "꺼졌을 때"
   ],
   "answer": "초록불",
   "explain": "초록불일 때 좌우를 살피고 건너요.",
   "readAloud": true
  },
  {
   "id": "jia-gen-002",
   "subject": "상식",
   "level": 1,
   "question": "불이 나면 몇 번에 전화할까요?",
   "choices": [
    "119",
    "112",
    "114",
    "100"
   ],
   "answer": "119",
   "explain": "불이 나거나 아프면 119!",
   "readAloud": true
  },
  {
   "id": "jia-gen-003",
   "subject": "상식",
   "level": 1,
   "question": "손은 언제 씻어야 할까요?",
   "choices": [
    "밥 먹기 전",
    "잠잘 때",
    "노래할 때",
    "책 읽을 때"
   ],
   "answer": "밥 먹기 전",
   "explain": "밥 먹기 전, 밖에 다녀와서 꼭 씻어요.",
   "readAloud": true
  },
  {
   "id": "jia-gen-004",
   "subject": "상식",
   "level": 1,
   "question": "일주일은 며칠일까요?",
   "choices": [
    "7일",
    "5일",
    "10일",
    "30일"
   ],
   "answer": "7일",
   "explain": "월화수목금토일, 7일이에요.",
   "readAloud": true
  },
  {
   "id": "jia-gen-005",
   "subject": "상식",
   "level": 2,
   "question": "무지개는 몇 가지 색일까요?",
   "choices": [
    "7가지",
    "3가지",
    "5가지",
    "10가지"
   ],
   "answer": "7가지",
   "explain": "빨주노초파남보, 7가지!",
   "readAloud": true
  },
  {
   "id": "jia-gen-006",
   "subject": "상식",
   "level": 1,
   "question": "이를 닦을 때 쓰는 것은?",
   "choices": [
    "칫솔",
    "숟가락",
    "빗",
    "연필"
   ],
   "answer": "칫솔",
   "explain": "칫솔과 치약으로 쓱싹쓱싹!",
   "readAloud": true
  },
  {
   "id": "jia-gen-007",
   "subject": "상식",
   "level": 1,
   "question": "겨울 다음에 오는 계절은?",
   "choices": [
    "봄",
    "여름",
    "가을",
    "겨울"
   ],
   "answer": "봄",
   "explain": "봄-여름-가을-겨울-봄!",
   "readAloud": true
  },
  {
   "id": "jia-gen-008",
   "subject": "상식",
   "level": 1,
   "question": "비가 올 때 필요한 것은?",
   "choices": [
    "우산",
    "선글라스",
    "부채",
    "썰매"
   ],
   "answer": "우산",
   "explain": "비 오는 날엔 우산과 장화!",
   "readAloud": true
  },
  {
   "id": "jia-gen-009",
   "subject": "상식",
   "level": 1,
   "question": "자동차를 타면 꼭 해야 하는 것은?",
   "choices": [
    "안전벨트 매기",
    "창문 밖으로 손 내밀기",
    "일어서기",
    "운전대 잡기"
   ],
   "answer": "안전벨트 매기",
   "explain": "차에 타면 안전벨트부터!",
   "readAloud": true
  },
  {
   "id": "jia-gen-010",
   "subject": "상식",
   "level": 2,
   "question": "모르는 사람이 같이 가자고 하면 어떻게 할까요?",
   "choices": [
    "싫어요! 하고 어른께 알린다",
    "따라간다",
    "사탕을 받는다",
    "혼자 숨는다"
   ],
   "answer": "싫어요! 하고 어른께 알린다",
   "explain": "모르는 사람은 따라가지 않고 엄마 아빠께 바로 말해요.",
   "readAloud": true
  },
  {
   "id": "jia-gen-011",
   "subject": "상식",
   "level": 2,
   "question": "한 시간은 몇 분일까요?",
   "choices": [
    "60분",
    "10분",
    "30분",
    "100분"
   ],
   "answer": "60분",
   "explain": "한 시간 = 60분",
   "readAloud": true
  },
  {
   "id": "jia-gen-012",
   "subject": "상식",
   "level": 1,
   "question": "해가 지고 깜깜해지는 때는?",
   "choices": [
    "밤",
    "아침",
    "점심",
    "낮"
   ],
   "answer": "밤",
   "explain": "해가 지면 밤이 돼요.",
   "readAloud": true
  },
  {
   "id": "jia-gen-013",
   "subject": "상식",
   "level": 2,
   "question": "112는 어디에 거는 전화일까요?",
   "choices": [
    "경찰서",
    "소방서",
    "병원",
    "학교"
   ],
   "answer": "경찰서",
   "explain": "위험할 때 경찰은 112!",
   "readAloud": true
  },
  {
   "id": "jia-gen-014",
   "subject": "상식",
   "level": 1,
   "question": "우리나라 국기의 이름은?",
   "choices": [
    "태극기",
    "무궁화",
    "한복",
    "애국가"
   ],
   "answer": "태극기",
   "explain": "우리나라 국기는 태극기예요.",
   "readAloud": true
  },
  {
   "id": "jia-gen-015",
   "subject": "상식",
   "level": 1,
   "question": "놀고 난 장난감은 어떻게 할까요?",
   "choices": [
    "제자리에 정리한다",
    "바닥에 둔다",
    "동생에게 미룬다",
    "숨긴다"
   ],
   "answer": "제자리에 정리한다",
   "explain": "정리하면 다음에 찾기 쉬워요.",
   "readAloud": true
  },
  {
   "id": "jia-sci-001",
   "subject": "과학",
   "level": 1,
   "question": "개구리가 아기일 때 이름은?",
   "choices": [
    "올챙이",
    "병아리",
    "송아지",
    "애벌레"
   ],
   "answer": "올챙이",
   "explain": "올챙이가 자라서 개구리가 돼요.",
   "readAloud": true
  },
  {
   "id": "jia-sci-002",
   "subject": "과학",
   "level": 1,
   "question": "병아리가 크면 무엇이 될까요?",
   "choices": [
    "닭",
    "오리",
    "참새",
    "독수리"
   ],
   "answer": "닭",
   "explain": "병아리 → 닭",
   "readAloud": true
  },
  {
   "id": "jia-sci-003",
   "subject": "과학",
   "level": 1,
   "question": "꽃에서 꿀을 모으는 곤충은?",
   "choices": [
    "꿀벌",
    "개미",
    "모기",
    "잠자리"
   ],
   "answer": "꿀벌",
   "explain": "꿀벌이 꿀을 만들어요.",
   "readAloud": true
  },
  {
   "id": "jia-sci-004",
   "subject": "과학",
   "level": 2,
   "question": "식물이 자라려면 무엇이 필요할까요?",
   "choices": [
    "물과 햇빛",
    "사탕",
    "장난감",
    "우유"
   ],
   "answer": "물과 햇빛",
   "explain": "식물은 물, 햇빛, 흙이 필요해요.",
   "readAloud": true
  },
  {
   "id": "jia-sci-005",
   "subject": "과학",
   "level": 1,
   "question": "얼음이 녹으면 무엇이 될까요?",
   "choices": [
    "물",
    "돌",
    "모래",
    "불"
   ],
   "answer": "물",
   "explain": "얼음이 녹으면 물이 돼요.",
   "readAloud": true
  },
  {
   "id": "jia-sci-006",
   "subject": "과학",
   "level": 1,
   "question": "밤하늘에 둥글게 뜨는 것은?",
   "choices": [
    "달",
    "해",
    "무지개",
    "구름"
   ],
   "answer": "달",
   "explain": "밤에는 달과 별이 보여요.",
   "readAloud": true
  },
  {
   "id": "jia-sci-007",
   "subject": "과학",
   "level": 2,
   "question": "다리가 8개인 동물은?",
   "choices": [
    "거미",
    "개미",
    "나비",
    "강아지"
   ],
   "answer": "거미",
   "explain": "거미는 다리가 8개! 곤충은 6개예요.",
   "readAloud": true
  },
  {
   "id": "jia-sci-008",
   "subject": "과학",
   "level": 1,
   "question": "알을 낳는 동물은?",
   "choices": [
    "닭",
    "강아지",
    "고양이",
    "소"
   ],
   "answer": "닭",
   "explain": "닭은 알을 낳아요.",
   "readAloud": true
  },
  {
   "id": "jia-sci-009",
   "subject": "과학",
   "level": 2,
   "question": "세상에서 가장 큰 동물은?",
   "choices": [
    "대왕고래",
    "코끼리",
    "기린",
    "공룡 인형"
   ],
   "answer": "대왕고래",
   "explain": "대왕고래(흰긴수염고래)는 코끼리보다 훨씬 커요.",
   "readAloud": true
  },
  {
   "id": "jia-sci-010",
   "subject": "과학",
   "level": 1,
   "question": "애벌레가 자라서 무엇이 될까요?",
   "choices": [
    "나비",
    "개구리",
    "새",
    "물고기"
   ],
   "answer": "나비",
   "explain": "애벌레 → 번데기 → 나비",
   "readAloud": true
  },
  {
   "id": "jia-his-001",
   "subject": "역사",
   "level": 1,
   "question": "한글을 만드신 임금님은?",
   "choices": [
    "세종대왕",
    "이순신",
    "단군",
    "홍길동"
   ],
   "answer": "세종대왕",
   "explain": "세종대왕이 한글을 만드셨어요.",
   "readAloud": true
  },
  {
   "id": "jia-his-002",
   "subject": "역사",
   "level": 1,
   "question": "우리나라의 수도는?",
   "choices": [
    "서울",
    "부산",
    "제주",
    "인천"
   ],
   "answer": "서울",
   "explain": "우리나라 수도는 서울이에요.",
   "readAloud": true
  },
  {
   "id": "jia-his-003",
   "subject": "역사",
   "level": 1,
   "question": "설날에 먹는 음식은?",
   "choices": [
    "떡국",
    "송편",
    "팥빙수",
    "케이크"
   ],
   "answer": "떡국",
   "explain": "설날엔 떡국 먹고 한 살 더!",
   "readAloud": true
  },
  {
   "id": "jia-his-004",
   "subject": "역사",
   "level": 1,
   "question": "추석에 빚어 먹는 떡은?",
   "choices": [
    "송편",
    "떡국",
    "가래떡",
    "꿀떡"
   ],
   "answer": "송편",
   "explain": "추석엔 송편을 빚어요.",
   "readAloud": true
  },
  {
   "id": "jia-his-005",
   "subject": "역사",
   "level": 1,
   "question": "우리나라 전통 옷의 이름은?",
   "choices": [
    "한복",
    "기모노",
    "드레스",
    "파자마"
   ],
   "answer": "한복",
   "explain": "우리 전통 옷은 한복이에요.",
   "readAloud": true
  }
 ],
 "jian": [
  {
   "id": "jian-kor-001",
   "subject": "국어",
   "level": 1,
   "question": "맞춤법이 바른 것은?",
   "choices": [
    "안 돼요",
    "안 되요",
    "않 돼요",
    "않 되요"
   ],
   "answer": "안 돼요",
   "explain": "'되어요'를 줄이면 '돼요'예요.",
   "readAloud": false
  },
  {
   "id": "jian-kor-002",
   "subject": "국어",
   "level": 1,
   "question": "맞춤법이 바른 것은?",
   "choices": [
    "며칠",
    "몇일",
    "몇칠",
    "며일"
   ],
   "answer": "며칠",
   "explain": "'며칠'이 바른 말이에요.",
   "readAloud": false
  },
  {
   "id": "jian-kor-003",
   "subject": "국어",
   "level": 2,
   "question": "'곧, 바로'라는 뜻으로 바르게 쓴 것은?",
   "choices": [
    "금세",
    "금새",
    "끔세",
    "금쇄"
   ],
   "answer": "금세",
   "explain": "'금시에'가 줄어 '금세'예요.",
   "readAloud": false
  },
  {
   "id": "jian-kor-004",
   "subject": "국어",
   "level": 2,
   "question": "맞춤법이 바른 것은?",
   "choices": [
    "웬일이니?",
    "왠일이니?",
    "웬지 몰라",
    "외일이니?"
   ],
   "answer": "웬일이니?",
   "explain": "'웬일'은 '어찌 된 일', '왠지'는 '왜인지'예요.",
   "readAloud": false
  },
  {
   "id": "jian-kor-005",
   "subject": "국어",
   "level": 1,
   "question": "맞춤법이 바른 것은?",
   "choices": [
    "설거지",
    "설겆이",
    "설걷이",
    "설거찌"
   ],
   "answer": "설거지",
   "explain": "'설거지'가 바른 말이에요.",
   "readAloud": false
  },
  {
   "id": "jian-kor-006",
   "subject": "국어",
   "level": 1,
   "question": "속담: 티끌 모아 ___",
   "choices": [
    "태산",
    "바다",
    "구름",
    "모래성"
   ],
   "answer": "태산",
   "explain": "작은 것도 모으면 크게 된다는 뜻이에요.",
   "readAloud": false
  },
  {
   "id": "jian-kor-007",
   "subject": "국어",
   "level": 2,
   "question": "속담: 가는 말이 고와야 ___",
   "choices": [
    "오는 말이 곱다",
    "가는 길이 멀다",
    "말이 달린다",
    "입이 즐겁다"
   ],
   "answer": "오는 말이 곱다",
   "explain": "내가 고운 말을 써야 남도 고운 말을 해요.",
   "readAloud": false
  },
  {
   "id": "jian-kor-008",
   "subject": "국어",
   "level": 1,
   "question": "속담: 소 잃고 ___ 고친다",
   "choices": [
    "외양간",
    "지붕",
    "울타리",
    "대문"
   ],
   "answer": "외양간",
   "explain": "일이 터진 뒤에 고쳐도 늦었다는 뜻이에요.",
   "readAloud": false
  },
  {
   "id": "jian-kor-009",
   "subject": "국어",
   "level": 2,
   "question": "속담: 낮말은 새가 듣고 밤말은 ___가 듣는다",
   "choices": [
    "쥐",
    "고양이",
    "부엉이",
    "개"
   ],
   "answer": "쥐",
   "explain": "아무도 없는 곳에서도 말조심하자는 뜻이에요.",
   "readAloud": false
  },
  {
   "id": "jian-kor-010",
   "subject": "국어",
   "level": 2,
   "question": "속담: 백지장도 ___ 들면 낫다",
   "choices": [
    "맞",
    "혼자",
    "나눠",
    "높이"
   ],
   "answer": "맞",
   "explain": "쉬운 일도 함께 하면 더 쉽다는 뜻이에요.",
   "readAloud": false
  },
  {
   "id": "jian-kor-011",
   "subject": "국어",
   "level": 1,
   "question": "'밥'의 높임말은?",
   "choices": [
    "진지",
    "식사",
    "간식",
    "반찬"
   ],
   "answer": "진지",
   "explain": "할아버지, 진지 드세요!",
   "readAloud": false
  },
  {
   "id": "jian-kor-012",
   "subject": "국어",
   "level": 1,
   "question": "'나이'의 높임말은?",
   "choices": [
    "연세",
    "나잇살",
    "생일",
    "세월"
   ],
   "answer": "연세",
   "explain": "할머니 연세가 어떻게 되세요?",
   "readAloud": false
  },
  {
   "id": "jian-kor-013",
   "subject": "국어",
   "level": 2,
   "question": "'선생님이 교실에 ___' 빈칸에 알맞은 높임 표현은?",
   "choices": [
    "계신다",
    "있는다",
    "있다",
    "있어"
   ],
   "answer": "계신다",
   "explain": "사람을 높일 때 '있다' → '계시다'",
   "readAloud": false
  },
  {
   "id": "jian-kor-014",
   "subject": "국어",
   "level": 2,
   "question": "모양을 흉내 내는 말은?",
   "choices": [
    "엉금엉금",
    "멍멍",
    "쾅쾅",
    "야옹"
   ],
   "answer": "엉금엉금",
   "explain": "엉금엉금은 거북이 기어가는 모양이에요.",
   "readAloud": false
  },
  {
   "id": "jian-kor-015",
   "subject": "국어",
   "level": 1,
   "question": "소리를 흉내 내는 말은?",
   "choices": [
    "멍멍",
    "살금살금",
    "반짝반짝",
    "엉금엉금"
   ],
   "answer": "멍멍",
   "explain": "멍멍은 강아지 소리예요.",
   "readAloud": false
  },
  {
   "id": "jian-kor-016",
   "subject": "국어",
   "level": 1,
   "question": "'오르다'의 반대말은?",
   "choices": [
    "내리다",
    "달리다",
    "올리다",
    "멈추다"
   ],
   "answer": "내리다",
   "explain": "계단을 오르다 ↔ 내리다",
   "readAloud": false
  },
  {
   "id": "jian-kor-017",
   "subject": "국어",
   "level": 1,
   "question": "'기쁘다'와 뜻이 비슷한 말은?",
   "choices": [
    "즐겁다",
    "슬프다",
    "무섭다",
    "졸리다"
   ],
   "answer": "즐겁다",
   "explain": "기쁘다 ≈ 즐겁다",
   "readAloud": false
  },
  {
   "id": "jian-kor-018",
   "subject": "국어",
   "level": 3,
   "question": "맞춤법이 바른 것은?",
   "choices": [
    "왠지 기분이 좋아",
    "웬지 기분이 좋아",
    "왠일인지 좋아",
    "웬지 몰라"
   ],
   "answer": "왠지 기분이 좋아",
   "explain": "'왠지'는 '왜인지'를 줄인 말이에요.",
   "readAloud": false
  },
  {
   "id": "jian-kor-019",
   "subject": "국어",
   "level": 1,
   "question": "'부지런하다'의 반대말은?",
   "choices": [
    "게으르다",
    "빠르다",
    "씩씩하다",
    "똑똑하다"
   ],
   "answer": "게으르다",
   "explain": "부지런하다 ↔ 게으르다",
   "readAloud": false
  },
  {
   "id": "jian-kor-020",
   "subject": "국어",
   "level": 1,
   "question": "묻는 문장 끝에 쓰는 문장 부호는?",
   "choices": [
    "물음표(?)",
    "마침표(.)",
    "느낌표(!)",
    "쉼표(,)"
   ],
   "answer": "물음표(?)",
   "explain": "너는 몇 살이니? ← 물음표",
   "readAloud": false
  },
  {
   "id": "jian-eng-001",
   "subject": "영어",
   "level": 1,
   "question": "'What's your name?'에 알맞은 대답은?",
   "choices": [
    "My name is Jian.",
    "I'm fine.",
    "I'm ten.",
    "Yes, I can."
   ],
   "answer": "My name is Jian.",
   "explain": "이름을 물으면 My name is ~",
   "readAloud": false
  },
  {
   "id": "jian-eng-002",
   "subject": "영어",
   "level": 1,
   "question": "'How old are you?'에 알맞은 대답은?",
   "choices": [
    "I'm ten years old.",
    "I'm happy.",
    "It's sunny.",
    "I like cats."
   ],
   "answer": "I'm ten years old.",
   "explain": "나이를 물으면 I'm ~ years old.",
   "readAloud": false
  },
  {
   "id": "jian-eng-003",
   "subject": "영어",
   "level": 1,
   "question": "'How are you?'에 알맞은 대답은?",
   "choices": [
    "I'm fine, thank you.",
    "I'm Jian.",
    "It's a cat.",
    "Good night."
   ],
   "answer": "I'm fine, thank you.",
   "explain": "기분을 물어보는 인사예요.",
   "readAloud": false
  },
  {
   "id": "jian-eng-004",
   "subject": "영어",
   "level": 2,
   "question": "'사과 두 개'를 영어로?",
   "choices": [
    "two apples",
    "two apple",
    "an apples",
    "twos apple"
   ],
   "answer": "two apples",
   "explain": "두 개 이상이면 -s를 붙여요.",
   "readAloud": false
  },
  {
   "id": "jian-eng-005",
   "subject": "영어",
   "level": 1,
   "question": "'big'의 반대말은?",
   "choices": [
    "small",
    "tall",
    "long",
    "happy"
   ],
   "answer": "small",
   "explain": "big ↔ small",
   "readAloud": false
  },
  {
   "id": "jian-eng-006",
   "subject": "영어",
   "level": 2,
   "question": "I ___ a student. 빈칸에 알맞은 말은?",
   "choices": [
    "am",
    "is",
    "are",
    "be"
   ],
   "answer": "am",
   "explain": "I 다음에는 am!",
   "readAloud": false
  },
  {
   "id": "jian-eng-007",
   "subject": "영어",
   "level": 2,
   "question": "She ___ my sister. 빈칸에 알맞은 말은?",
   "choices": [
    "is",
    "am",
    "are",
    "be"
   ],
   "answer": "is",
   "explain": "he, she, it 다음에는 is!",
   "readAloud": false
  },
  {
   "id": "jian-eng-008",
   "subject": "영어",
   "level": 2,
   "question": "They ___ my friends. 빈칸에 알맞은 말은?",
   "choices": [
    "are",
    "is",
    "am",
    "be"
   ],
   "answer": "are",
   "explain": "we, you, they 다음에는 are!",
   "readAloud": false
  },
  {
   "id": "jian-eng-009",
   "subject": "영어",
   "level": 1,
   "question": "Monday 다음 요일은?",
   "choices": [
    "Tuesday",
    "Sunday",
    "Friday",
    "Thursday"
   ],
   "answer": "Tuesday",
   "explain": "Monday → Tuesday → Wednesday…",
   "readAloud": false
  },
  {
   "id": "jian-eng-010",
   "subject": "영어",
   "level": 1,
   "question": "'일요일'은 영어로?",
   "choices": [
    "Sunday",
    "Monday",
    "Saturday",
    "Friday"
   ],
   "answer": "Sunday",
   "explain": "Sunday = 일요일",
   "readAloud": false
  },
  {
   "id": "jian-eng-011",
   "subject": "영어",
   "level": 2,
   "question": "숫자 12는 영어로?",
   "choices": [
    "twelve",
    "twenty",
    "eleven",
    "two"
   ],
   "answer": "twelve",
   "explain": "eleven(11), twelve(12)",
   "readAloud": false
  },
  {
   "id": "jian-eng-012",
   "subject": "영어",
   "level": 1,
   "question": "'elephant'는 어떤 동물일까요?",
   "choices": [
    "코끼리",
    "기린",
    "하마",
    "사자"
   ],
   "answer": "코끼리",
   "explain": "elephant = 코끼리",
   "readAloud": false
  },
  {
   "id": "jian-eng-013",
   "subject": "영어",
   "level": 2,
   "question": "'Can you swim?' 할 수 있을 때 대답은?",
   "choices": [
    "Yes, I can.",
    "Yes, I am.",
    "No, I can.",
    "Yes, you can't."
   ],
   "answer": "Yes, I can.",
   "explain": "Can으로 물으면 can으로 대답해요.",
   "readAloud": false
  },
  {
   "id": "jian-eng-014",
   "subject": "영어",
   "level": 1,
   "question": "'It's rainy.'는 무슨 뜻일까요?",
   "choices": [
    "비가 와요",
    "눈이 와요",
    "해가 쨍쨍해요",
    "바람이 불어요"
   ],
   "answer": "비가 와요",
   "explain": "rainy = 비 오는",
   "readAloud": false
  },
  {
   "id": "jian-eng-015",
   "subject": "영어",
   "level": 2,
   "question": "'kitchen'은 어디일까요?",
   "choices": [
    "부엌",
    "침실",
    "화장실",
    "거실"
   ],
   "answer": "부엌",
   "explain": "kitchen = 부엌",
   "readAloud": false
  },
  {
   "id": "jian-eng-016",
   "subject": "영어",
   "level": 2,
   "question": "고양이가 상자 '안에' 있어요: The cat is ___ the box.",
   "choices": [
    "in",
    "on",
    "under",
    "at"
   ],
   "answer": "in",
   "explain": "in = 안에, on = 위에, under = 아래에",
   "readAloud": false
  },
  {
   "id": "jian-eng-017",
   "subject": "영어",
   "level": 1,
   "question": "'I like apples.'의 뜻은?",
   "choices": [
    "나는 사과를 좋아해",
    "나는 사과가 싫어",
    "나는 사과를 먹어",
    "사과가 크다"
   ],
   "answer": "나는 사과를 좋아해",
   "explain": "like = 좋아하다",
   "readAloud": false
  },
  {
   "id": "jian-eng-018",
   "subject": "영어",
   "level": 1,
   "question": "'purple'은 무슨 색일까요?",
   "choices": [
    "보라색",
    "분홍색",
    "주황색",
    "갈색"
   ],
   "answer": "보라색",
   "explain": "purple = 보라색",
   "readAloud": false
  },
  {
   "id": "jian-eng-019",
   "subject": "영어",
   "level": 1,
   "question": "'Sit down, please.'의 뜻은?",
   "choices": [
    "앉아 주세요",
    "일어나 주세요",
    "조용히 해 주세요",
    "들어오세요"
   ],
   "answer": "앉아 주세요",
   "explain": "sit down = 앉다, stand up = 일어서다",
   "readAloud": false
  },
  {
   "id": "jian-eng-020",
   "subject": "영어",
   "level": 1,
   "question": "'hot'의 반대말은?",
   "choices": [
    "cold",
    "warm",
    "big",
    "fast"
   ],
   "answer": "cold",
   "explain": "hot ↔ cold",
   "readAloud": false
  },
  {
   "id": "jian-his-001",
   "subject": "역사",
   "level": 1,
   "question": "고조선을 세운 사람은?",
   "choices": [
    "단군왕검",
    "주몽",
    "왕건",
    "이성계"
   ],
   "answer": "단군왕검",
   "explain": "우리 역사 첫 나라 고조선은 단군왕검이 세웠어요.",
   "readAloud": false
  },
  {
   "id": "jian-his-002",
   "subject": "역사",
   "level": 1,
   "question": "훈민정음(한글)을 만든 임금은?",
   "choices": [
    "세종대왕",
    "정조",
    "태조",
    "광개토대왕"
   ],
   "answer": "세종대왕",
   "explain": "1443년 세종대왕이 훈민정음을 만들었어요.",
   "readAloud": false
  },
  {
   "id": "jian-his-003",
   "subject": "역사",
   "level": 1,
   "question": "거북선을 이끌고 나라를 지킨 장군은?",
   "choices": [
    "이순신",
    "강감찬",
    "을지문덕",
    "김유신"
   ],
   "answer": "이순신",
   "explain": "이순신 장군은 거북선으로 바다를 지켰어요.",
   "readAloud": false
  },
  {
   "id": "jian-his-004",
   "subject": "역사",
   "level": 2,
   "question": "삼국 시대의 세 나라가 아닌 것은?",
   "choices": [
    "고려",
    "고구려",
    "백제",
    "신라"
   ],
   "answer": "고려",
   "explain": "삼국은 고구려, 백제, 신라예요.",
   "readAloud": false
  },
  {
   "id": "jian-his-005",
   "subject": "역사",
   "level": 2,
   "question": "삼국을 통일한 나라는?",
   "choices": [
    "신라",
    "고구려",
    "백제",
    "가야"
   ],
   "answer": "신라",
   "explain": "신라가 삼국을 통일했어요.",
   "readAloud": false
  },
  {
   "id": "jian-his-006",
   "subject": "역사",
   "level": 2,
   "question": "별을 관측하던 첨성대가 있는 도시는?",
   "choices": [
    "경주",
    "서울",
    "부여",
    "평양"
   ],
   "answer": "경주",
   "explain": "신라의 수도였던 경주에 있어요.",
   "readAloud": false
  },
  {
   "id": "jian-his-007",
   "subject": "역사",
   "level": 3,
   "question": "3·1 운동이 일어난 해는?",
   "choices": [
    "1919년",
    "1945년",
    "1950년",
    "1988년"
   ],
   "answer": "1919년",
   "explain": "1919년 3월 1일, 독립 만세를 외쳤어요.",
   "readAloud": false
  },
  {
   "id": "jian-his-008",
   "subject": "역사",
   "level": 1,
   "question": "나라를 되찾은 것을 기념하는 광복절은?",
   "choices": [
    "8월 15일",
    "3월 1일",
    "10월 9일",
    "6월 6일"
   ],
   "answer": "8월 15일",
   "explain": "1945년 8월 15일에 광복했어요.",
   "readAloud": false
  },
  {
   "id": "jian-his-009",
   "subject": "역사",
   "level": 1,
   "question": "한글날은 언제일까요?",
   "choices": [
    "10월 9일",
    "10월 3일",
    "8월 15일",
    "5월 5일"
   ],
   "answer": "10월 9일",
   "explain": "10월 9일은 한글날!",
   "readAloud": false
  },
  {
   "id": "jian-his-010",
   "subject": "역사",
   "level": 2,
   "question": "세종대왕 때 비의 양을 재는 측우기를 만든 과학자는?",
   "choices": [
    "장영실",
    "정약용",
    "김정호",
    "허준"
   ],
   "answer": "장영실",
   "explain": "장영실은 측우기, 해시계 등을 만들었어요.",
   "readAloud": false
  },
  {
   "id": "jian-his-011",
   "subject": "역사",
   "level": 2,
   "question": "고구려의 땅을 크게 넓힌 왕은?",
   "choices": [
    "광개토대왕",
    "세종대왕",
    "온조왕",
    "태조 왕건"
   ],
   "answer": "광개토대왕",
   "explain": "광개토대왕은 고구려 영토를 넓혔어요.",
   "readAloud": false
  },
  {
   "id": "jian-his-012",
   "subject": "역사",
   "level": 2,
   "question": "고려를 세운 사람은?",
   "choices": [
    "왕건",
    "이성계",
    "주몽",
    "박혁거세"
   ],
   "answer": "왕건",
   "explain": "918년 왕건이 고려를 세웠어요.",
   "readAloud": false
  },
  {
   "id": "jian-his-013",
   "subject": "역사",
   "level": 2,
   "question": "조선을 세운 사람은?",
   "choices": [
    "이성계",
    "왕건",
    "세종대왕",
    "단군왕검"
   ],
   "answer": "이성계",
   "explain": "1392년 태조 이성계가 조선을 세웠어요.",
   "readAloud": false
  },
  {
   "id": "jian-his-014",
   "subject": "역사",
   "level": 2,
   "question": "3·1 운동에 앞장선 소녀 독립운동가는?",
   "choices": [
    "유관순",
    "신사임당",
    "허난설헌",
    "선덕여왕"
   ],
   "answer": "유관순",
   "explain": "유관순 열사는 3·1 운동에 앞장섰어요.",
   "readAloud": false
  },
  {
   "id": "jian-his-015",
   "subject": "역사",
   "level": 3,
   "question": "팔만대장경을 만든 나라는?",
   "choices": [
    "고려",
    "신라",
    "조선",
    "백제"
   ],
   "answer": "고려",
   "explain": "고려 사람들이 나라를 지키려는 마음으로 만들었어요.",
   "readAloud": false
  },
  {
   "id": "jian-his-016",
   "subject": "역사",
   "level": 2,
   "question": "불국사와 석굴암을 만든 나라는?",
   "choices": [
    "신라",
    "고려",
    "조선",
    "고구려"
   ],
   "answer": "신라",
   "explain": "경주에 있는 신라의 문화유산이에요.",
   "readAloud": false
  },
  {
   "id": "jian-his-017",
   "subject": "역사",
   "level": 3,
   "question": "대한민국 임시정부를 이끈 독립운동가는?",
   "choices": [
    "김구",
    "장영실",
    "김정호",
    "이순신"
   ],
   "answer": "김구",
   "explain": "김구 선생님은 임시정부의 주석이었어요.",
   "readAloud": false
  },
  {
   "id": "jian-his-018",
   "subject": "역사",
   "level": 1,
   "question": "경복궁은 어느 나라의 궁궐일까요?",
   "choices": [
    "조선",
    "고려",
    "신라",
    "백제"
   ],
   "answer": "조선",
   "explain": "경복궁은 조선의 으뜸 궁궐이에요.",
   "readAloud": false
  },
  {
   "id": "jian-his-019",
   "subject": "역사",
   "level": 3,
   "question": "대동여지도를 만든 사람은?",
   "choices": [
    "김정호",
    "장영실",
    "정약용",
    "김홍도"
   ],
   "answer": "김정호",
   "explain": "김정호가 우리나라 지도를 정밀하게 그렸어요.",
   "readAloud": false
  },
  {
   "id": "jian-his-020",
   "subject": "역사",
   "level": 3,
   "question": "'훈민정음'의 뜻은?",
   "choices": [
    "백성을 가르치는 바른 소리",
    "왕의 노래",
    "나라의 법",
    "하늘의 글"
   ],
   "answer": "백성을 가르치는 바른 소리",
   "explain": "백성이 쉽게 쓰도록 만든 글자예요.",
   "readAloud": false
  },
  {
   "id": "jian-sci-001",
   "subject": "과학",
   "level": 1,
   "question": "물이 끓는 온도는 약 몇 도일까요?",
   "choices": [
    "100도",
    "0도",
    "50도",
    "200도"
   ],
   "answer": "100도",
   "explain": "물은 약 100℃에서 끓어요.",
   "readAloud": false
  },
  {
   "id": "jian-sci-002",
   "subject": "과학",
   "level": 1,
   "question": "물이 어는 온도는?",
   "choices": [
    "0도",
    "100도",
    "10도",
    "-50도"
   ],
   "answer": "0도",
   "explain": "물은 0℃에서 얼어요.",
   "readAloud": false
  },
  {
   "id": "jian-sci-003",
   "subject": "과학",
   "level": 1,
   "question": "지구가 그 둘레를 도는 별은?",
   "choices": [
    "태양",
    "달",
    "북극성",
    "화성"
   ],
   "answer": "태양",
   "explain": "지구는 1년에 한 번 태양 둘레를 돌아요.",
   "readAloud": false
  },
  {
   "id": "jian-sci-004",
   "subject": "과학",
   "level": 2,
   "question": "태양계에서 가장 큰 행성은?",
   "choices": [
    "목성",
    "지구",
    "화성",
    "금성"
   ],
   "answer": "목성",
   "explain": "목성은 지구보다 훨씬 커요.",
   "readAloud": false
  },
  {
   "id": "jian-sci-005",
   "subject": "과학",
   "level": 1,
   "question": "지구 둘레를 도는 위성은?",
   "choices": [
    "달",
    "태양",
    "목성",
    "별똥별"
   ],
   "answer": "달",
   "explain": "달은 지구의 위성이에요.",
   "readAloud": false
  },
  {
   "id": "jian-sci-006",
   "subject": "과학",
   "level": 1,
   "question": "곤충의 다리는 몇 개일까요?",
   "choices": [
    "6개",
    "4개",
    "8개",
    "10개"
   ],
   "answer": "6개",
   "explain": "곤충은 다리 6개, 거미는 8개!",
   "readAloud": false
  },
  {
   "id": "jian-sci-007",
   "subject": "과학",
   "level": 3,
   "question": "식물이 햇빛으로 양분을 만드는 것을 무엇이라 할까요?",
   "choices": [
    "광합성",
    "호흡",
    "증발",
    "소화"
   ],
   "answer": "광합성",
   "explain": "잎에서 햇빛, 물, 이산화 탄소로 양분을 만들어요.",
   "readAloud": false
  },
  {
   "id": "jian-sci-008",
   "subject": "과학",
   "level": 1,
   "question": "자석에 붙는 것은?",
   "choices": [
    "철 클립",
    "나무젓가락",
    "플라스틱 컵",
    "종이"
   ],
   "answer": "철 클립",
   "explain": "자석은 철로 된 물건을 끌어당겨요.",
   "readAloud": false
  },
  {
   "id": "jian-sci-009",
   "subject": "과학",
   "level": 3,
   "question": "어른의 몸에 있는 뼈는 약 몇 개일까요?",
   "choices": [
    "206개",
    "50개",
    "100개",
    "1000개"
   ],
   "answer": "206개",
   "explain": "어른은 약 206개의 뼈가 있어요.",
   "readAloud": false
  },
  {
   "id": "jian-sci-010",
   "subject": "과학",
   "level": 2,
   "question": "수증기는 어떤 상태일까요?",
   "choices": [
    "기체",
    "고체",
    "액체",
    "얼음"
   ],
   "answer": "기체",
   "explain": "물이 기체가 된 것이 수증기예요.",
   "readAloud": false
  },
  {
   "id": "jian-sci-011",
   "subject": "과학",
   "level": 2,
   "question": "소리는 무엇 때문에 날까요?",
   "choices": [
    "물체가 떨려서",
    "색깔 때문에",
    "무게 때문에",
    "냄새 때문에"
   ],
   "answer": "물체가 떨려서",
   "explain": "북을 치면 북 가죽이 떨리며 소리가 나요.",
   "readAloud": false
  },
  {
   "id": "jian-sci-012",
   "subject": "과학",
   "level": 2,
   "question": "나비의 한살이 순서로 알맞은 것은?",
   "choices": [
    "알→애벌레→번데기→나비",
    "알→번데기→애벌레→나비",
    "애벌레→알→나비→번데기",
    "나비→알→번데기→애벌레"
   ],
   "answer": "알→애벌레→번데기→나비",
   "explain": "나비는 번데기를 거치는 완전 탈바꿈을 해요.",
   "readAloud": false
  },
  {
   "id": "jian-sci-013",
   "subject": "과학",
   "level": 2,
   "question": "하늘을 나는 박쥐는 무슨 동물일까요?",
   "choices": [
    "포유류",
    "새",
    "곤충",
    "파충류"
   ],
   "answer": "포유류",
   "explain": "박쥐는 새끼를 낳아 젖을 먹이는 포유류예요.",
   "readAloud": false
  },
  {
   "id": "jian-sci-014",
   "subject": "과학",
   "level": 2,
   "question": "고래는 어떻게 숨을 쉴까요?",
   "choices": [
    "허파로 숨 쉰다",
    "아가미로 숨 쉰다",
    "피부로 숨 쉰다",
    "숨을 안 쉰다"
   ],
   "answer": "허파로 숨 쉰다",
   "explain": "고래는 물 위로 올라와 허파로 숨 쉬어요.",
   "readAloud": false
  },
  {
   "id": "jian-sci-015",
   "subject": "과학",
   "level": 2,
   "question": "무지개는 무엇이 있을 때 생길까요?",
   "choices": [
    "햇빛과 물방울",
    "바람과 모래",
    "달빛과 눈",
    "구름과 번개"
   ],
   "answer": "햇빛과 물방울",
   "explain": "햇빛이 물방울을 지나며 여러 색으로 나뉘어요.",
   "readAloud": false
  },
  {
   "id": "jian-sci-016",
   "subject": "과학",
   "level": 1,
   "question": "해가 뜨는 방향은?",
   "choices": [
    "동쪽",
    "서쪽",
    "남쪽",
    "북쪽"
   ],
   "answer": "동쪽",
   "explain": "해는 동쪽에서 떠서 서쪽으로 져요.",
   "readAloud": false
  },
  {
   "id": "jian-sci-017",
   "subject": "과학",
   "level": 2,
   "question": "지구 표면의 대부분을 덮고 있는 것은?",
   "choices": [
    "바다",
    "사막",
    "숲",
    "얼음"
   ],
   "answer": "바다",
   "explain": "지구 겉면의 약 70%가 바다예요.",
   "readAloud": false
  },
  {
   "id": "jian-sci-018",
   "subject": "과학",
   "level": 2,
   "question": "심장이 하는 일은?",
   "choices": [
    "피를 온몸으로 보낸다",
    "음식을 소화한다",
    "숨을 쉰다",
    "생각을 한다"
   ],
   "answer": "피를 온몸으로 보낸다",
   "explain": "심장은 펌프처럼 피를 보내요.",
   "readAloud": false
  },
  {
   "id": "jian-sci-019",
   "subject": "과학",
   "level": 2,
   "question": "그림자가 생기는 까닭은?",
   "choices": [
    "빛이 물체에 막혀서",
    "물체가 무거워서",
    "바람이 불어서",
    "소리가 나서"
   ],
   "answer": "빛이 물체에 막혀서",
   "explain": "빛은 곧게 나아가다 물체에 막혀요.",
   "readAloud": false
  },
  {
   "id": "jian-sci-020",
   "subject": "과학",
   "level": 1,
   "question": "얼음이 가장 빨리 녹는 곳은?",
   "choices": [
    "햇볕이 드는 곳",
    "냉동실",
    "그늘",
    "눈 위"
   ],
   "answer": "햇볕이 드는 곳",
   "explain": "따뜻할수록 빨리 녹아요.",
   "readAloud": false
  },
  {
   "id": "jian-gen-001",
   "subject": "상식",
   "level": 1,
   "question": "1년은 몇 개월일까요?",
   "choices": [
    "12개월",
    "10개월",
    "7개월",
    "24개월"
   ],
   "answer": "12개월",
   "explain": "1월부터 12월까지!",
   "readAloud": false
  },
  {
   "id": "jian-gen-002",
   "subject": "상식",
   "level": 1,
   "question": "우리나라의 꽃(국화)은?",
   "choices": [
    "무궁화",
    "장미",
    "해바라기",
    "벚꽃"
   ],
   "answer": "무궁화",
   "explain": "무궁화는 우리나라 꽃이에요.",
   "readAloud": false
  },
  {
   "id": "jian-gen-003",
   "subject": "상식",
   "level": 1,
   "question": "우리나라의 국가(나라 노래)는?",
   "choices": [
    "애국가",
    "아리랑",
    "산토끼",
    "학교종"
   ],
   "answer": "애국가",
   "explain": "동해 물과 백두산이~ 애국가!",
   "readAloud": false
  },
  {
   "id": "jian-gen-004",
   "subject": "상식",
   "level": 2,
   "question": "세계에서 가장 넓은 대륙은?",
   "choices": [
    "아시아",
    "아프리카",
    "유럽",
    "남극"
   ],
   "answer": "아시아",
   "explain": "우리나라도 아시아에 있어요.",
   "readAloud": false
  },
  {
   "id": "jian-gen-005",
   "subject": "상식",
   "level": 2,
   "question": "세계에서 가장 넓은 바다는?",
   "choices": [
    "태평양",
    "대서양",
    "인도양",
    "북극해"
   ],
   "answer": "태평양",
   "explain": "태평양은 가장 넓고 깊은 바다예요.",
   "readAloud": false
  },
  {
   "id": "jian-gen-006",
   "subject": "상식",
   "level": 1,
   "question": "올림픽 깃발의 고리는 몇 개일까요?",
   "choices": [
    "5개",
    "3개",
    "4개",
    "7개"
   ],
   "answer": "5개",
   "explain": "다섯 대륙을 뜻하는 고리 5개!",
   "readAloud": false
  },
  {
   "id": "jian-gen-007",
   "subject": "상식",
   "level": 1,
   "question": "일본의 수도는?",
   "choices": [
    "도쿄",
    "오사카",
    "베이징",
    "방콕"
   ],
   "answer": "도쿄",
   "explain": "일본의 수도는 도쿄예요.",
   "readAloud": false
  },
  {
   "id": "jian-gen-008",
   "subject": "상식",
   "level": 2,
   "question": "미국의 수도는?",
   "choices": [
    "워싱턴 D.C.",
    "뉴욕",
    "로스앤젤레스",
    "시카고"
   ],
   "answer": "워싱턴 D.C.",
   "explain": "가장 큰 도시는 뉴욕이지만 수도는 워싱턴 D.C.예요.",
   "readAloud": false
  },
  {
   "id": "jian-gen-009",
   "subject": "상식",
   "level": 1,
   "question": "에펠탑이 있는 도시는?",
   "choices": [
    "파리",
    "런던",
    "로마",
    "도쿄"
   ],
   "answer": "파리",
   "explain": "프랑스 파리의 상징이에요.",
   "readAloud": false
  },
  {
   "id": "jian-gen-010",
   "subject": "상식",
   "level": 3,
   "question": "4년에 한 번 오는 윤년의 2월은 며칠까지 있을까요?",
   "choices": [
    "29일",
    "28일",
    "30일",
    "31일"
   ],
   "answer": "29일",
   "explain": "윤년에는 2월 29일이 있어요.",
   "readAloud": false
  },
  {
   "id": "jian-gen-011",
   "subject": "상식",
   "level": 1,
   "question": "축구 경기에서 한 팀은 몇 명이 뛸까요?",
   "choices": [
    "11명",
    "5명",
    "9명",
    "15명"
   ],
   "answer": "11명",
   "explain": "골키퍼까지 11명이에요.",
   "readAloud": false
  },
  {
   "id": "jian-gen-012",
   "subject": "상식",
   "level": 2,
   "question": "보통 피아노의 건반은 모두 몇 개일까요?",
   "choices": [
    "88개",
    "52개",
    "100개",
    "66개"
   ],
   "answer": "88개",
   "explain": "흰 건반 52개 + 검은 건반 36개 = 88개!",
   "readAloud": false
  },
  {
   "id": "jian-gen-013",
   "subject": "상식",
   "level": 1,
   "question": "시계의 짧은바늘이 가리키는 것은?",
   "choices": [
    "시",
    "분",
    "초",
    "날짜"
   ],
   "answer": "시",
   "explain": "짧은바늘은 시, 긴바늘은 분!",
   "readAloud": false
  },
  {
   "id": "jian-gen-014",
   "subject": "상식",
   "level": 2,
   "question": "500원 동전에 그려진 새는?",
   "choices": [
    "학",
    "참새",
    "독수리",
    "비둘기"
   ],
   "answer": "학",
   "explain": "500원에는 학이 날고 있어요.",
   "readAloud": false
  },
  {
   "id": "jian-gen-015",
   "subject": "상식",
   "level": 2,
   "question": "10원 동전에 그려진 탑은?",
   "choices": [
    "다보탑",
    "석가탑",
    "에펠탑",
    "남산타워"
   ],
   "answer": "다보탑",
   "explain": "경주 불국사의 다보탑이에요.",
   "readAloud": false
  },
  {
   "id": "jian-gen-016",
   "subject": "상식",
   "level": 1,
   "question": "우리나라 동쪽 바다에 있는 우리 땅 섬은?",
   "choices": [
    "독도",
    "제주도",
    "강화도",
    "거제도"
   ],
   "answer": "독도",
   "explain": "독도는 우리 땅!",
   "readAloud": false
  },
  {
   "id": "jian-gen-017",
   "subject": "상식",
   "level": 1,
   "question": "한라산이 있는 곳은?",
   "choices": [
    "제주도",
    "서울",
    "부산",
    "강원도"
   ],
   "answer": "제주도",
   "explain": "제주도 한가운데에 한라산이 있어요.",
   "readAloud": false
  },
  {
   "id": "jian-gen-018",
   "subject": "상식",
   "level": 2,
   "question": "세계에서 가장 높은 산은?",
   "choices": [
    "에베레스트산",
    "한라산",
    "백두산",
    "후지산"
   ],
   "answer": "에베레스트산",
   "explain": "약 8,849m, 세계 최고봉이에요.",
   "readAloud": false
  },
  {
   "id": "jian-gen-019",
   "subject": "상식",
   "level": 1,
   "question": "중국의 수도는?",
   "choices": [
    "베이징",
    "상하이",
    "홍콩",
    "도쿄"
   ],
   "answer": "베이징",
   "explain": "중국의 수도는 베이징이에요.",
   "readAloud": false
  },
  {
   "id": "jian-gen-020",
   "subject": "상식",
   "level": 1,
   "question": "범죄를 신고하는 전화번호는?",
   "choices": [
    "112",
    "119",
    "114",
    "120"
   ],
   "answer": "112",
   "explain": "경찰은 112, 화재·구급은 119!",
   "readAloud": false
  }
 ]
};
