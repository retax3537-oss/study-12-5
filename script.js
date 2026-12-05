// 1. 명작 에피소드 데이터
const episodes = [
  {
    category: 'black',
    badge: '검은 조직 핵심',
    title: '검은 조직과의 재회 (TV 176~178화)',
    summary: '하이바라 아이가 조직원 진·워커와 다시 마주치며 일촉즉발의 위기에 빠지는 긴장감 넘치는 에피소드.',
    point: '추천 포인트: 하이바라의 정체 발각 위기와 코난의 기지'
  },
  {
    category: 'black',
    badge: '검은 조직 핵심',
    title: '적과 흑의 크래시 (TV 491~504화)',
    summary: 'FBI와 검은 조직의 전면 충돌을 다룬 초대형 장기 시리즈. 아카이 슈이치의 명장면이 탄생한 전설의 편.',
    point: '추천 포인트: 코난 시리즈 사상 최고의 두뇌 심리전'
  },
  {
    category: 'mystery',
    badge: '레전드 추리/스릴',
    title: '월광 소나타 살인사건 (TV 11화)',
    summary: '외딴섬 츠키카게섬에서 울려 퍼지는 베토벤의 월광 소나타와 함께 벌어지는 연쇄 사건. 코난의 가치관을 바꾼 비극적 명작.',
    point: '추천 포인트: 코난이 범인을 끝까지 살려야 한다고 다짐하게 된 계기'
  },
  {
    category: 'mystery',
    badge: '레전드 추리/스릴',
    title: '그리고 인어는 없어졌다 (TV 222~224화)',
    summary: '인어 전설이 전해지는 섬에서 벌어지는 기묘한 실종 사건과 소름 돋는 반전 트릭이 돋보이는 정통 미스터리.',
    point: '추천 포인트: 핫토리 헤이지와의 콤비 플레이 & 치밀한 트릭'
  },
  {
    category: 'kid',
    badge: '괴도 키드 특집',
    title: '모여든 명탐정! 쿠도 신이치 vs 괴도 키드 (TV 219화)',
    summary: '황혼의 저택에 초대받은 명탐정들과 괴도 키드의 화려한 첫 대결을 그린 스페셜 에피소드.',
    point: '추천 포인트: 괴도 키드의 전설적인 등장과 저택의 숨겨진 비밀'
  },
  {
    category: 'kid',
    badge: '괴도 키드 특집',
    title: '칠흑의 특급 (미스터리 트레인) (TV 701~704화)',
    summary: '달리는 호화 열차 안에서 검은 조직과 괴도 키드, 코난이 동시에 얽히는 블록버스터급 에피소드.',
    point: '추천 포인트: 열차 밀실 추리와 반전에 반전을 거듭하는 전개'
  }
];

// 2. 추천 극장판 데이터
const movies = [
  {
    year: '극장판 6기 (2002)',
    title: '베이커가의 망령',
    summary: '가상현실 게임 ‘코쿤’ 속에서 19세기 런던의 잭 더 리퍼를 추적하는 코난 시리즈 역대 최고 명작 중 하나.',
    point: '관전 포인트: 인공지능 노아의 방주와 홈즈 세계관의 완벽한 결합'
  },
  {
    year: '극장판 5기 (2001)',
    title: '천국으로의 카운트다운',
    summary: '초고층 트윈 타워 빌딩에서 벌어진 연쇄 살인 사건과 검은 조직의 폭파 테러를 다룬 스릴러 걸작.',
    point: '관전 포인트: 옥상에서 건너편 빌딩으로 차를 타고 탈출하는 명장면'
  },
  {
    year: '극장판 13기 (2009)',
    title: '칠흑의 추적자',
    summary: '광역 연쇄 살인 사건 현장에 검은 조직의 스파이 ‘아이리시’가 잠입하며 코난의 정체가 최대 위기에 놓인다.',
    point: '관전 포인트: 조직원 아이리시와의 1:1 격투 및 헬기 추격전'
  },
  {
    year: '극장판 26기 (2023)',
    title: '흑철의 어영',
    summary: '해양 시설 ‘퍼시픽 부이’를 둘러싼 검은 조직과 코난·하이바라의 정면 승부를 그린 최신 흥행 대작.',
    point: '관전 포인트: 하이바라 아이 중심의 서사와 압도적인 액션 연출'
  }
];

// 캐릭터 상징 벡터 SVG 생성 도우미 (로컬 이미지 파일로 교체 가능)
function createSvgAvatar(bgColor, symbolSvg) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240">
    <defs>
      <radialGradient id="g" cx="50%" cy="45%" r="60%">
        <stop offset="0%" stop-color="${bgColor}" stop-opacity="0.65"/>
        <stop offset="100%" stop-color="#070d1f" stop-opacity="1"/>
      </radialGradient>
    </defs>
    <rect width="400" height="240" fill="url(#g)"/>
    <circle cx="200" cy="120" r="78" fill="none" stroke="#38bdf8" stroke-opacity="0.25" stroke-width="1.5" stroke-dasharray="6 4"/>
    ${symbolSvg}
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// 3. 등장인물 데이터 (image 속성에 './images/conan.png' 등 실제 경로를 넣으면 바로 적용됩니다)
const characters = [
  {
    name: '에도가와 코난',
    enName: 'EDOGAWA CONAN / KUDO SHINICHI',
    role: '주인공 · 고교생 명탐정',
    image: createSvgAvatar('#2563eb', `
      <!-- 코난 안경 & 나비넥타이 심볼 -->
      <rect x="132" y="88" width="54" height="34" rx="10" fill="none" stroke="#f8fafc" stroke-width="4"/>
      <rect x="214" y="88" width="54" height="34" rx="10" fill="none" stroke="#f8fafc" stroke-width="4"/>
      <line x1="186" y1="104" x2="214" y2="104" stroke="#f8fafc" stroke-width="4"/>
      <polygon points="168,150 200,165 168,180" fill="#e11d48"/>
      <polygon points="232,150 200,165 232,180" fill="#e11d48"/>
      <circle cx="200" cy="165" r="7" fill="#be123c"/>
    `),
    shortDesc: 'APTX4869로 몸이 작아졌지만, 날카로운 추리력으로 사건을 해결하는 명탐정.',
    fullDesc: '원래는 ‘일본 경찰의 구세주’로 불리던 천재 고등학생 탐정 쿠도 신이치. 검은 조직의 음모로 초등학생의 모습이 되었으나, 아가사 박사의 발명품(나비넥타이형 음성변조기, 마취총 손목시계 등)을 활용해 수많은 난제를 해결한다.',
    keyword: '추리력, 축구 실력, 나비넥타이 음성변조기',
    quote: '“진실은 언제나 단 하나!”'
  },
  {
    name: '하이바라 아이',
    enName: 'HAIBARA AI / MIYANO SHIHO',
    role: '전 검은 조직 과학자',
    image: createSvgAvatar('#7c3aed', `
      <!-- APTX4869 캡슐 심볼 -->
      <g transform="rotate(-28 200 120)">
        <rect x="145" y="100" width="55" height="40" rx="20" fill="#e11d48"/>
        <rect x="195" y="100" width="60" height="40" rx="20" fill="#f8fafc"/>
        <text x="200" y="125" font-family="monospace" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">APTX 4869</text>
      </g>
    `),
    shortDesc: 'APTX4869의 개발자이자 코난의 가장 든든한 조력자.',
    fullDesc: '검은 조직에서 ‘셰리’라는 코드네임으로 활동하던 천재 과학자. 언니의 죽음 이후 조직을 탈출하기 위해 스스로 약을 복용하고 작아졌다. 냉철한 분석력과 과학 지식으로 코난을 돕는다.',
    keyword: 'APTX4869, 냉철한 직감, 해독제 연구',
    quote: '“사람은 누구나 거스를 수 없는 시간의 흐름 속에서 살아가는 거야.”'
  },
  {
    name: '괴도 키드 (쿠로바 카이토)',
    enName: 'KAITO KID / KUROBA KAITO',
    role: '월하의 마술사',
    image: createSvgAvatar('#0284c7', `
      <!-- 실크햇 & 모노클(외알안경) 심볼 -->
      <rect x="172" y="66" width="56" height="46" rx="4" fill="#f8fafc"/>
      <rect x="172" y="98" width="56" height="8" fill="#2563eb"/>
      <ellipse cx="200" cy="112" rx="48" ry="8" fill="#f8fafc"/>
      <circle cx="216" cy="146" r="16" fill="none" stroke="#38bdf8" stroke-width="3"/>
      <path d="M232 146 Q244 166 234 182" fill="none" stroke="#38bdf8" stroke-width="2"/>
    `),
    shortDesc: '화려한 마술과 변장으로 보석을 훔치는 코난의 숙명적 라이벌.',
    fullDesc: '아버지의 죽음에 얽힌 진실을 파헤치기 위해 2대 괴도 키드가 된 천재 마술사. 완벽한 변장술과 성대모사, 행글라이더를 이용한 공중 탈출로 경찰을 농락하며 코난과 팽팽한 두뇌 싸움을 펼친다.',
    keyword: '포커페이스, 변장술, 빅 주얼',
    quote: '“괴도는 창의적인 예술가, 탐정은 그 뒤를 쫓는 비평가에 불과하지.”'
  },
  {
    name: '아카이 슈이치',
    enName: 'AKAI SHUICHI / RYE',
    role: 'FBI 수사관',
    image: createSvgAvatar('#be123c', `
      <!-- 저격 스코프 크로스헤어 심볼 -->
      <circle cx="200" cy="120" r="46" fill="none" stroke="#f43f5e" stroke-width="3"/>
      <circle cx="200" cy="120" r="22" fill="none" stroke="#f43f5e" stroke-width="1.5"/>
      <line x1="140" y1="120" x2="260" y2="120" stroke="#f43f5e" stroke-width="2"/>
      <line x1="200" y1="60" x2="200" y2="180" stroke="#f43f5e" stroke-width="2"/>
      <circle cx="200" cy="120" r="4" fill="#fff"/>
    `),
    shortDesc: '검은 조직이 가장 두려워하는 ‘실버 불릿(은탄환)’.',
    fullDesc: '과거 ‘라이’라는 코드네임으로 검은 조직에 잠입했던 FBI 최고의 수사관이자 저격수. 냉정한 판단력과 700야드 밖의 표적을 정확히 맞히는 초인적인 사격 실력을 지녔다.',
    keyword: '실버 불릿, 저격 실력, FBI 에이스',
    quote: '“두려워할 필요는 없어. 이 탄환은 반드시 심장을 꿰뚫을 테니까.”'
  }
];

// 4. 명탐정 코난 추리 퀴즈 데이터
const quizData = [
  {
    question: 'Q1. 쿠도 신이치가 검은 조직에게 강제로 복용당해 초등학생이 된 독약의 이름은 무엇일까요?',
    options: ['APTX4869', 'SILVER-1412', 'SHERRY-007', 'BLACK-999'],
    answer: 0,
    explanation: '정답은 APTX4869(아포톡신 4869)입니다. 하이바라 아이(미야노 시호)가 개발했습니다.'
  },
  {
    question: 'Q2. 괴도 키드를 상징하는 국제 범죄자 번호(코드 번호)는 무엇일까요?',
    options: ['괴도 0504호', '괴도 1412호', '괴도 4869호', '괴도 221B호'],
    answer: 1,
    explanation: '정답은 1412호! 쿠도 유사쿠가 1412를 흘려 쓴 것을 기자가 KID로 읽으면서 괴도 키드가 되었습니다.'
  },
  {
    question: 'Q3. 코난이 모리 코고로를 잠재울 때 사용하는 아가사 박사의 발명품은 무엇일까요?',
    options: ['킥력 증강 슈즈', '터보 엔진 스케이트보드', '마취총 손목시계', '범인 추적 안경'],
    answer: 2,
    explanation: '정답은 마취총 손목시계! 조준경을 세워 마취침을 발사하고 나비넥타이 음성변조기로 추리를 대신합니다.'
  },
  {
    question: 'Q4. 검은 조직에서 아카이 슈이치가 잠입 수사관으로 활동하던 시절의 코드네임은?',
    options: ['버본 (Bourbon)', '라이 (Rye)', '진 (Gin)', '스카치 (Scotch)'],
    answer: 1,
    explanation: '정답은 라이(Rye)! 버본은 아무로 토오루(후루야 레이)의 코드네임입니다.'
  },
  {
    question: 'Q5. 쿠도 신이치가 가장 존경하는 소설 속 명탐정 셜록 홈즈의 하숙집 주소는?',
    options: ['베이커가 221B번지', '옥스퍼드가 101A번지', '트라팔가 광장 7번지', '빅벤 타워 12층'],
    answer: 0,
    explanation: '정답은 런던 베이커가 221B번지! 극장판 6기 <베이커가의 망령>의 핵심 무대이기도 합니다.'
  }
];

// 타이핑 효과
const quoteText = '어둠 속에 숨겨진 단서를 찾아, 검은 조직의 그림자와 미스터리의 진실을 파헤치는 추리 아카이브';
const typingTarget = document.getElementById('typing-quote');
let charIndex = 0;

function typeWriter() {
  if (charIndex < quoteText.length) {
    typingTarget.textContent += quoteText.charAt(charIndex);
    charIndex++;
    setTimeout(typeWriter, 38);
  }
}

// 에피소드 렌더링
const episodeGrid = document.getElementById('episode-grid');
function renderEpisodes(filter = 'all') {
  const filtered = filter === 'all'
    ? episodes
    : episodes.filter(ep => ep.category === filter);

  episodeGrid.innerHTML = filtered.map(ep => `
    <article class="card">
      <div>
        <span class="card-tag">${ep.badge}</span>
        <h3>${ep.title}</h3>
        <p>${ep.summary}</p>
      </div>
      <div class="card-footer">${ep.point}</div>
    </article>
  `).join('');
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderEpisodes(btn.dataset.filter);
  });
});

// 극장판 렌더링
const movieGrid = document.getElementById('movie-grid');
function renderMovies() {
  movieGrid.innerHTML = movies.map(movie => `
    <article class="card">
      <div>
        <span class="card-tag crimson">${movie.year}</span>
        <h3>${movie.title}</h3>
        <p>${movie.summary}</p>
      </div>
      <div class="card-footer">${movie.point}</div>
    </article>
  `).join('');
}

// 등장인물 렌더링 및 모달 제어
const characterGrid = document.getElementById('character-grid');
const modal = document.getElementById('char-modal');

function renderCharacters() {
  characterGrid.innerHTML = characters.map((char, idx) => `
    <div class="char-card" data-index="${idx}" tabindex="0" role="button" aria-label="${char.name} 상세 보기">
      <div class="char-img-wrap">
        <img src="${char.image}" alt="${char.name} 일러스트" class="char-img" />
      </div>
      <div class="char-body">
        <div>
          <span class="char-role">${char.role}</span>
          <h3>${char.name}</h3>
          <p>${char.shortDesc}</p>
        </div>
        <span class="char-more">프로파일 상세 보기 &rarr;</span>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.char-card').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.index));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card.dataset.index);
      }
    });
  });
}

function openModal(index) {
  const char = characters[index];
  const modalImg = document.getElementById('modal-img');
  modalImg.src = char.image;
  modalImg.alt = `${char.name} 프로필 이미지`;

  document.getElementById('modal-role').textContent = char.role;
  document.getElementById('modal-name').textContent = char.name;
  document.getElementById('modal-en').textContent = char.enName;
  document.getElementById('modal-desc').textContent = char.fullDesc;
  document.getElementById('modal-keyword').textContent = char.keyword;
  document.getElementById('modal-quote').textContent = char.quote;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-backdrop').addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

// 퀴즈 미니게임 로직
let currentQuizIdx = 0;
let quizScore = 0;

function loadQuiz() {
  const quizBox = document.getElementById('quiz-box');
  if (currentQuizIdx >= quizData.length) {
    renderQuizResult(quizBox);
    return;
  }

  const current = quizData[currentQuizIdx];
  quizBox.innerHTML = `
    <div class="quiz-top">
      <span class="quiz-progress">QUESTION ${currentQuizIdx + 1} / ${quizData.length}</span>
      <span class="quiz-score-badge">현재 점수: ${quizScore}점</span>
    </div>
    <h3 class="quiz-question">${current.question}</h3>
    <div class="quiz-options">
      ${current.options.map((opt, idx) => `
        <button class="quiz-option-btn" data-opt="${idx}">${idx + 1}. ${opt}</button>
      `).join('')}
    </div>
    <p id="quiz-feedback" class="quiz-feedback" aria-live="polite"></p>
    <div class="quiz-actions">
      <button id="quiz-next-btn" class="btn btn-primary" style="display: none;">
        ${currentQuizIdx === quizData.length - 1 ? '최종 등급 확인하기' : '다음 문제 →'}
      </button>
    </div>
  `;

  const optionBtns = quizBox.querySelectorAll('.quiz-option-btn');
  const feedbackEl = document.getElementById('quiz-feedback');
  const nextBtn = document.getElementById('quiz-next-btn');

  optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selected = Number(btn.dataset.opt);
      optionBtns.forEach(b => (b.disabled = true));

      if (selected === current.answer) {
        btn.classList.add('correct');
        quizScore += 20;
        feedbackEl.textContent = `⭕ 정답입니다! ${current.explanation}`;
      } else {
        btn.classList.add('wrong');
        optionBtns[current.answer].classList.add('correct');
        feedbackEl.textContent = `❌ 아쉽네요! ${current.explanation}`;
      }
      nextBtn.style.display = 'inline-block';
    });
  });

  nextBtn.addEventListener('click', () => {
    currentQuizIdx++;
    loadQuiz();
  });
}

function renderQuizResult(container) {
  let rankTitle = '소년 탐정단 견습생';
  let rankDesc = '아직 사건 현장이 낯설지만 잠재력이 넘치는 초보 탐정입니다!';

  if (quizScore === 100) {
    rankTitle = '🏆 헤이세이·레이와의 홈즈 (특급 명탐정)';
    rankDesc = '완벽합니다! 검은 조직의 암호까지 단숨에 풀어낼 최고의 추리력을 지니셨네요.';
  } else if (quizScore >= 60) {
    rankTitle = '🔍 명탐정 코난 공인 파트너';
    rankDesc = '훌륭한 추리력입니다! 코난과 함께 난제를 해결할 자격이 충분합니다.';
  }

  container.innerHTML = `
    <div class="quiz-result">
      <span class="result-rank">${rankTitle}</span>
      <h3>최종 점수: ${quizScore}점 / 100점</h3>
      <p>${rankDesc}</p>
      <button id="quiz-restart-btn" class="btn btn-primary">다시 도전하기</button>
    </div>
  `;

  document.getElementById('quiz-restart-btn').addEventListener('click', () => {
    currentQuizIdx = 0;
    quizScore = 0;
    loadQuiz();
  });
}

// 초기 실행
typeWriter();
renderEpisodes();
renderMovies();
renderCharacters();
loadQuiz();
