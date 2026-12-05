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

// 3. 등장인물 데이터
const characters = [
  {
    initial: 'C',
    name: '에도가와 코난',
    enName: 'EDOGAWA CONAN / KUDO SHINICHI',
    role: '주인공 · 고교생 명탐정',
    shortDesc: 'APTX4869로 몸이 작아졌지만, 날카로운 추리력으로 사건을 해결하는 명탐정.',
    fullDesc: '원래는 ‘일본 경찰의 구세주’로 불리던 천재 고등학생 탐정 쿠도 신이치. 검은 조직의 음모로 초등학생의 모습이 되었으나, 아가사 박사의 발명품(나비넥타이형 음성변조기, 마취총 손목시계 등)을 활용해 수많은 난제를 해결한다.',
    keyword: '추리력, 축구 실력, 나비넥타이 음성변조기',
    quote: '“진실은 언제나 단 하나!”'
  },
  {
    initial: 'H',
    name: '하이바라 아이',
    enName: 'HAIBARA AI / MIYANO SHIHO',
    role: '전 검은 조직 과학자',
    shortDesc: 'APTX4869의 개발자이자 코난의 가장 든든한 조력자.',
    fullDesc: '검은 조직에서 ‘셰리’라는 코드네임으로 활동하던 천재 과학자. 언니의 죽음 이후 조직을 탈출하기 위해 스스로 약을 복용하고 작아졌다. 냉철한 분석력과 과학 지식으로 코난을 돕는다.',
    keyword: 'APTX4869, 냉철한 직감, 해독제 연구',
    quote: '“사람은 누구나 거스를 수 없는 시간의 흐름 속에서 살아가는 거야.”'
  },
  {
    initial: 'K',
    name: '괴도 키드 (쿠로바 카이토)',
    enName: 'KAITO KID / KUROBA KAITO',
    role: '월하의 마술사',
    shortDesc: '화려한 마술과 변장으로 보석을 훔치는 코난의 숙명적 라이벌.',
    fullDesc: '아버지의 죽음에 얽힌 진실을 파헤치기 위해 2대 괴도 키드가 된 천재 마술사. 완벽한 변장술과 성대모사, 행글라이더를 이용한 공중 탈출로 경찰을 농락하며 코난과 팽팽한 두뇌 싸움을 펼친다.',
    keyword: '포커페이스, 변장술, 빅 주얼',
    quote: '“괴도는 창의적인 예술가, 탐정은 그 뒤를 쫓는 비평가에 불과하지.”'
  },
  {
    initial: 'A',
    name: '아카이 슈이치',
    enName: 'AKAI SHUICHI / RYE',
    role: 'FBI 수사관',
    shortDesc: '검은 조직이 가장 두려워하는 ‘실버 불릿(은탄환)’.',
    fullDesc: '과거 ‘라이’라는 코드네임으로 검은 조직에 잠입했던 FBI 최고의 수사관이자 저격수. 냉정한 판단력과 700야드 밖의 표적을 정확히 맞히는 초인적인 사격 실력을 지녔다.',
    keyword: '실버 불릿, 저격 실력, FBI 에이스',
    quote: '“두려워할 필요는 없어. 이 탄환은 반드시 심장을 꿰뚫을 테니까.”'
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

// 필터 버튼 이벤트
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
      <div class="char-avatar">${char.initial}</div>
      <span class="char-role">${char.role}</span>
      <h3>${char.name}</h3>
      <p>${char.shortDesc}</p>
      <span class="char-more">프로파일 상세 보기 &rarr;</span>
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

// 초기 실행
typeWriter();
renderEpisodes();
renderMovies();
renderCharacters();
