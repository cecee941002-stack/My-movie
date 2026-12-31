(function () {
  'use strict';

  const STORAGE_KEY = 'hobby_archive_final_v1';
  const THEME_KEY = 'hobby_archive_theme_v1';
  const GEMINI_KEY_STORAGE = 'hobby_archive_gemini_key_v1';
  const AI_THEMES_STORAGE = 'hobby_archive_ai_themes_v1';
  const AI_DAILY_STORAGE = 'hobby_archive_ai_daily_v1';
  const AI_PINNED_STORAGE = 'hobby_archive_ai_pinned_v1';
  const TICKET_ART_STORAGE = 'hobby_archive_ticket_art_v1';

  const CATEGORIES = [
    { id: 'all', label: '전체' },
    { id: 'movie', label: '🎬 영화' },
    { id: 'drama', label: '📺 드라마' },
    { id: 'game', label: '🎮 게임' },
    { id: 'book', label: '📚 책' }
  ];

  const SENTIMENTS = [
    { id: 'masterpiece', label: '👑 인생작', cls: 'sent-masterpiece' },
    { id: 'immersive', label: '🔥 몰입감', cls: 'sent-immersive' },
    { id: 'killing', label: '🍿 킬링타임', cls: 'sent-killing' },
    { id: 'mixed', label: '⚖️ 호불호', cls: 'sent-mixed' },
    { id: 'avoid', label: '💀 지뢰작', cls: 'sent-avoid' }
  ];

  const THEATERS = ['CGV', '롯데시네마', '메가박스'];
  const OTTS = ['넷플릭스', '디즈니+', '티빙', '쿠팡플레이', '웨이브'];
  const GAME_PLATFORMS = ['Steam', 'PS5', 'Switch', 'Xbox', 'PC', '모바일'];
  const BOOK_PLATFORMS = ['종이책', '밀리의 서재', '리디북스', '예스24', '교보문고'];
  const PALETTES = {
    movie: [['#7C2D12', '#1C1917'], ['#881337', '#1E1B4B'], ['#1E3A8A', '#0F172A']],
    drama: [['#064E3B', '#0F172A'], ['#312E81', '#111827']],
    game: [['#0F766E', '#1E3A8A'], ['#4C1D95', '#111827']],
    book: [['#1D4ED8', '#0F172A'], ['#9A3412', '#1C1917']]
  };

  const FALLBACK_OFFICIAL_SERIES = [
    {
      id: 'dune-trilogy',
      emoji: '🏜️',
      title: '듄 트릴로지',
      category: '영화',
      badge: '듄 트릴로지 마스터',
      items: [
        { title: '듄', year: '2021', aliases: ['듄1', '듄파트1'] },
        { title: '듄: 파트 2', year: '2024', aliases: ['듄2', '듄파트2'] },
        { title: '듄: 메시아', year: '2026', aliases: ['듄3', '듄파트3'] }
      ]
    },
    {
      id: 'bong-class-trilogy',
      emoji: '🎬',
      title: '봉준호 대표작 컬렉션',
      category: '영화',
      badge: '봉테일 마스터',
      items: [
        { title: '기생충', year: '2019' },
        { title: '살인의 추억', year: '2003' },
        { title: '설국열차', year: '2013' }
      ]
    },
    {
      id: 'villeneuve-sf',
      emoji: '🛸',
      title: '드니 빌뇌브 SF 연대기',
      category: '영화',
      badge: '사막과 네온의 거장',
      items: [
        { title: '컨택트', year: '2016' },
        { title: '블레이드 러너 2049', year: '2017' },
        { title: '듄: 파트 2', year: '2024' }
      ]
    },
    {
      id: 'nolan-timespace',
      emoji: '⏳',
      title: '놀란 시공간 3부작',
      category: '영화',
      badge: '시공간 설계자',
      items: [
        { title: '인셉션', year: '2010' },
        { title: '인터스텔라', year: '2014' },
        { title: '테넷', year: '2020' }
      ]
    },
    {
      id: 'nolan-darkknight',
      emoji: '🦇',
      title: '다크 나이트 트릴로지',
      category: '영화',
      badge: '고담의 수호자',
      items: [
        { title: '배트맨 비긴즈', year: '2005' },
        { title: '다크 나이트', year: '2008' },
        { title: '다크 나이트 라이즈', year: '2012' }
      ]
    },
    {
      id: 'spiderverse-trilogy',
      emoji: '🕷️',
      title: '스파이더맨 뉴 유니버스',
      category: '영화',
      badge: '멀티버스 히어로',
      items: [
        { title: '스파이더맨: 뉴 유니버스', year: '2018' },
        { title: '스파이더맨: 어크로스 더 유니버스', year: '2023' },
        { title: '스파이더맨: 비욘드 더 유니버스', year: '2027' }
      ]
    },
    {
      id: 'lotr-trilogy',
      emoji: '💍',
      title: '반지의 제왕 트릴로지',
      category: '영화',
      badge: '가운데땅 원정대',
      items: [
        { title: '반지의 제왕: 반지 원정대', year: '2001' },
        { title: '반지의 제왕: 두 개의 탑', year: '2002' },
        { title: '반지의 제왕: 왕의 귀환', year: '2003' }
      ]
    },
    {
      id: 'andy-weir-trilogy',
      emoji: '🚀',
      title: '앤디 위어 하드 SF 3부작',
      category: '책',
      badge: '과학 생존 마스터',
      items: [
        { title: '마션', year: '2011' },
        { title: '아르테미스', year: '2017' },
        { title: '프로젝트 헤일메리', year: '2021' }
      ]
    },
    {
      id: 'openworld-master',
      emoji: '🎮',
      title: '오픈월드 게임 마스터',
      category: '게임',
      badge: '오픈월드 정복자',
      items: [
        { title: '발더스 게이트 3', year: '2023' },
        { title: '젤다의 전설: 왕국의 눈물', year: '2023' },
        { title: '엘든 링', year: '2022' }
      ]
    },
    {
      id: 'zelda-switch',
      emoji: '🗡️',
      title: '젤다의 전설 스위치 연대기',
      category: '게임',
      badge: '하이랄의 영웅',
      items: [
        { title: '젤다의 전설: 브레스 오브 더 와일드', year: '2017', aliases: ['야생의숨결', '젤다야숨'] },
        { title: '젤다의 전설: 왕국의 눈물', year: '2023', aliases: ['왕눈', '젤다왕눈'] },
        { title: '젤다의 전설: 지혜의 투영', year: '2024' }
      ]
    }
  ];

  const FALLBACK_HIDDEN_CHALLENGES = [
    {
      id: 'hidden-34-untranslatable',
      emoji: '👽',
      title: '외계 문명 · 우주 조우',
      category: '히든',
      badge: '미지 접촉 탐험가',
      items: [
        { title: '컨택트', year: '2016' },
        { title: '마션', year: '2011' },
        { title: '인터스텔라', year: '2014' }
      ]
    },
    {
      id: 'hidden-47-cyberpunk',
      emoji: '🌃',
      title: '사이버펑크 비 오는 밤거리',
      category: '히든',
      badge: '네온 레인 탐험가',
      items: [
        { title: '블레이드 러너 2049', year: '2017' },
        { title: '공각기동대', year: '1995' },
        { title: '사이버펑크 엣지러너', year: '2022' }
      ]
    },
    {
      id: 'hidden-sand-survival',
      emoji: '🦂',
      title: '붉은 사막과 황야의 개척자',
      category: '히든',
      badge: '모래폭풍 생존자',
      items: [
        { title: '듄', year: '2021' },
        { title: '매드맥스: 분노의 도로', year: '2015' },
        { title: '마션', year: '2011' }
      ]
    }
  ];

  const SAMPLE_RECORDS = [
    {
      id: 'r1', category: 'movie', status: 'done', title: '오펜하이머', creator: '크리스토퍼 놀란',
      date: '2026-12-20', venue: 'CGV', myRating: 4.9, rt: 93, meta: 90, aladin: null,
      sentiment: 'masterpiece', ost: true, series: false, perk: true, filmAdapt: false,
      ostTitle: 'Can You Hear The Music', ostUrl: 'https://youtu.be/4JZ-o3iAJv4',
      review: '거대한 폭발음보다 무서웠던 한 과학자의 침묵과 내면.',
      quote: '나는 이제 죽음이요, 세상의 파괴자가 되었도다.',
      memo: '아이맥스 사운드가 압도적이었다. 후반부 청문회 교차 편집이 백미.',
      progress: 0, total: 0, theme: ''
    },
    {
      id: 'r2', category: 'movie', status: 'wish', title: '듄: 파트 2', creator: '드니 빌뇌브',
      date: '2026-12-28', venue: '메가박스', myRating: 0, rt: 92, meta: 79, aladin: null,
      sentiment: '', ost: false, series: true, perk: false, filmAdapt: false,
      ostTitle: '', ostUrl: '',
      review: '돌비 시네마 재개봉 때 꼭 사운드로 경험하고 싶은 작품.',
      quote: '두려움은 정신을 죽인다.',
      memo: '1편 복습 후 관람 예정.',
      progress: 0, total: 0, theme: ''
    },
    {
      id: 'r3', category: 'movie', status: 'done', title: '스파이더맨: 어크로스 더 유니버스', creator: '조아킴 도스 산토스',
      date: '2026-08-14', venue: 'CGV', myRating: 4.8, rt: 95, meta: 86, aladin: null,
      sentiment: 'immersive', ost: true, series: true, perk: true, filmAdapt: false,
      ostTitle: 'Am I Dreaming', ostUrl: 'https://youtu.be/P00HMxdsVZI',
      review: '애니메이션 연출의 한계를 매 프레임 갈아치운 미친 비주얼.',
      quote: '누구나 가면을 쓸 수 있어.',
      memo: '메트로 부민 OST 앨범 통째로 플레이리스트에 추가.',
      progress: 0, total: 0, theme: ''
    },
    {
      id: 'r4', category: 'movie', status: 'done', title: '컨택트', creator: '드니 빌뇌브',
      date: '2026-11-15', venue: '넷플릭스', myRating: 4.7, rt: 94, meta: 81, aladin: null,
      sentiment: 'masterpiece', ost: true, series: false, perk: false, filmAdapt: false,
      ostTitle: 'On The Nature Of Daylight', ostUrl: 'https://youtu.be/rVN1B-tUpgs',
      review: '언어가 시간을 바꾸는 순간 찾아오는 묵직한 SF의 여운.',
      quote: '삶의 시작과 끝을 다 알아도 나는 이 길을 택할 거야.',
      memo: '원작 소설 네 인생의 이야기도 함께 읽어볼 것.',
      progress: 0, total: 0, theme: ''
    },
    {
      id: 'r4b', category: 'movie', status: 'done', title: '블레이드 러너 2049', creator: '드니 빌뇌브',
      date: '2026-06-12', venue: 'CGV', myRating: 4.5, rt: 88, meta: 81, aladin: null,
      sentiment: 'masterpiece', ost: true, series: true, perk: false, filmAdapt: false,
      ostTitle: '2049', ostUrl: 'https://youtu.be/2L5b8A3q6-E',
      review: '비 내리는 네온 디스토피아 속에서 인간다움을 묻는 압도적 미학.',
      quote: '가장 인간적인 일은 누군가를 위해 죽는 거야.',
      memo: '로저 디킨스의 촬영과 사운드 디자인이 완벽하게 어우러진 SF 걸작.',
      progress: 0, total: 0, theme: ''
    },
    {
      id: 'r5', category: 'movie', status: 'done', title: '기생충', creator: '봉준호',
      date: '2026-06-22', venue: 'CGV', myRating: 5.0, rt: 99, meta: 96, aladin: null,
      sentiment: 'masterpiece', ost: false, series: false, perk: true, filmAdapt: false,
      ostTitle: '', ostUrl: '',
      review: '계단과 냄새로 계급을 그려낸 완벽한 블랙 코미디 스릴러.',
      quote: '아들아, 너는 계획이 다 있구나.',
      memo: '디테일 하나하나가 전부 복선이라 N회차할수록 새롭다.',
      progress: 0, total: 0, theme: ''
    },
    {
      id: 'r5b', category: 'movie', status: 'done', title: '살인의 추억', creator: '봉준호',
      date: '2025-11-08', venue: '넷플릭스', myRating: 4.9, rt: 95, meta: 82, aladin: null,
      sentiment: 'masterpiece', ost: false, series: false, perk: false, filmAdapt: false,
      ostTitle: '', ostUrl: '',
      review: '안개 낀 논두렁과 형사의 마지막 시선이 남기는 깊은 잔상.',
      quote: '밥은 먹고 다니냐.',
      memo: '시대의 공기를 고스란히 담아낸 한국 영화사의 걸작.',
      progress: 0, total: 0, theme: ''
    },
    {
      id: 'r5c', category: 'movie', status: 'done', title: '설국열차', creator: '봉준호',
      date: '2025-04-19', venue: '넷플릭스', myRating: 4.5, rt: 94, meta: 84, aladin: null,
      sentiment: 'immersive', ost: false, series: false, perk: false, filmAdapt: false,
      ostTitle: '', ostUrl: '',
      review: '질주하는 기차 칸마다 압축된 계급 사회의 날카로운 우화.',
      quote: '우리는 모두 제자리를 지켜야 한다.',
      memo: '엔진 칸을 향해 전진할 때마다 바뀌는 공간 미술이 인상적이다.',
      progress: 0, total: 0, theme: ''
    },
    {
      id: 'r6', category: 'drama', status: 'in_progress', title: '세브란스: 단절', creator: '벤 스틸러',
      date: '2026-12-10', venue: '디즈니+', myRating: 4.6, rt: 97, meta: 86, aladin: null,
      sentiment: 'immersive', ost: false, series: true, perk: false, filmAdapt: false,
      ostTitle: '', ostUrl: '',
      review: '기억이 분리된 직장인이라는 설정을 극한까지 밀어붙인 미스터리.',
      quote: '모든 일은 동등하게 중요합니다.',
      memo: '6화 엔딩에서 소름. 시즌2도 바로 이어서 볼 예정.',
      progress: 6, total: 10, theme: ''
    },
    {
      id: 'r7', category: 'book', status: 'in_progress', title: '프로젝트 헤일메리', creator: '앤디 위어',
      date: '2026-12-18', venue: '종이책', myRating: 4.8, rt: null, meta: null, aladin: 9.6,
      sentiment: 'immersive', ost: false, series: false, perk: false, filmAdapt: true,
      ostTitle: '', ostUrl: '',
      review: '과학 문제 해결의 쾌감과 예상치 못한 우정이 폭발하는 하드 SF.',
      quote: '기뻐, 기뻐, 기뻐! 록키와 함께라면.',
      memo: '340p 돌파! 라이언 고슬링 주연 영화화도 기대 중.',
      progress: 340, total: 612, theme: ''
    },
    {
      id: 'r8', category: 'book', status: 'done', title: '마션', creator: '앤디 위어',
      date: '2026-05-20', venue: '밀리의 서재', myRating: 4.5, rt: null, meta: null, aladin: 9.4,
      sentiment: 'killing', ost: false, series: false, perk: false, filmAdapt: true,
      ostTitle: '', ostUrl: '',
      review: '화성에 홀로 남아 감자를 키우는 유쾌한 생존 일지.',
      quote: '결국 방법은 하나다. 과학으로 끝장을 보는 수밖에.',
      memo: '위트 있는 문체 덕분에 500페이지가 순식간에 읽혔다.',
      progress: 512, total: 512, theme: ''
    },
    {
      id: 'r8b', category: 'book', status: 'done', title: '아르테미스', creator: '앤디 위어',
      date: '2026-03-08', venue: '리디북스', myRating: 4.3, rt: null, meta: null, aladin: 8.8,
      sentiment: 'killing', ost: false, series: false, perk: false, filmAdapt: false,
      ostTitle: '', ostUrl: '',
      review: '달의 첫 번째 도시에서 벌어지는 속도감 넘치는 SF 범죄 활극.',
      quote: '달에서는 중력만 가벼운 게 아니야.',
      memo: '저중력 환경 물리 법칙을 활용한 액션 묘사가 돋보인다.',
      progress: 384, total: 384, theme: ''
    },
    {
      id: 'r9', category: 'game', status: 'done', title: '발더스 게이트 3', creator: '라리안 스튜디오',
      date: '2026-09-10', venue: 'Steam', myRating: 4.9, rt: null, meta: 96, aladin: null,
      sentiment: 'masterpiece', ost: true, series: true, perk: false, filmAdapt: false,
      ostTitle: 'Down By The River', ostUrl: 'https://youtu.be/z1N8m5n3v8Y',
      review: '상상하는 모든 선택이 이야기가 되는 RPG의 새로운 정점.',
      quote: '운명의 주사위는 이미 던져졌다.',
      memo: '1회차 120시간 클리어. 다음엔 다크 어지 루트 도전.',
      progress: 0, total: 0, theme: ''
    },
    {
      id: 'r10', category: 'game', status: 'done', title: '젤다의 전설: 왕국의 눈물', creator: '닌텐도',
      date: '2026-04-18', venue: 'Switch', myRating: 4.9, rt: null, meta: 96, aladin: null,
      sentiment: 'masterpiece', ost: true, series: true, perk: false, filmAdapt: false,
      ostTitle: 'Main Theme (Tears of the Kingdom)', ostUrl: 'https://youtu.be/f4s1h2YetNY',
      review: '하늘과 지저를 잇는 자유로운 발명과 모험의 기적.',
      quote: '당신의 손이 다시 세계를 이어줄 거예요.',
      memo: '조나우 기어 조립만으로도 수십 시간 순삭.',
      progress: 0, total: 0, theme: ''
    }
  ];

  const FALLBACK_AI_THEMES = [
    {
      id: 't_hard_sf',
      emoji: '🚀',
      title: '우주 · 하드 SF 탐험',
      description: '과학적 고증과 미지의 우주, 시간의 상대성을 정면으로 다루는 하드 SF 서사에 깊은 몰입감을 느끼시는 취향입니다.',
      keywords: ['우주', '화성', '외계', '과학', 'sf', '헤일메리', '마션', '컨택트', '듄', '인터스텔라', '삼체'],
      recommendations: [
        { cat: 'game', title: '아우터 와일즈', creator: '모비우스 디지털', match: 98, ott: 'Steam', meta: 85, review: '22분 타임루프 속에서 태양계 고대 문명의 비밀을 푸는 우주 탐험 명작.' },
        { cat: 'drama', title: '포 올 맨카인드', creator: '로널드 D. 무어', match: 95, ott: 'Apple TV+', rt: 92, meta: 81, review: '인류의 달 착륙 이후 우주 경쟁이 멈추지 않았던 대체역사 하드 SF.' },
        { cat: 'movie', title: '인터스텔라', creator: '크리스토퍼 놀란', match: 99, ott: '쿠팡플레이', rt: 73, meta: 74, review: '상대성 이론과 블랙홀을 압도적 시네마로 구현한 우주 대서사.' },
        { cat: 'book', title: '삼체', creator: '류츠신', match: 96, ott: '종이책', aladin: 9.2, review: '문명 간 생존 법칙과 차원 물리학을 다룬 스케일 최강의 하드 SF.' }
      ]
    },
    {
      id: 't_mystery_suspense',
      emoji: '🧩',
      title: '치밀한 미스터리 · 서스펜스',
      description: '복선이 촘촘히 맞물리고 인물의 심리와 진실이 서서히 드러나는 고밀도 서스펜스를 선호하시는 패턴이 보입니다.',
      keywords: ['기생충', '단절', '세브란스', '미스터리', '스릴러', '살인', '추리', '복선', '청문회', '오펜하이머'],
      recommendations: [
        { cat: 'game', title: '디스코 엘리시움', creator: 'ZA/UM', match: 97, ott: 'Steam', meta: 97, review: '기억을 잃은 형사의 내면과 도시의 음모를 파헤치는 추리 RPG.' },
        { cat: 'drama', title: '다크', creator: '바란 보 오다르', match: 96, ott: '넷플릭스', rt: 95, meta: 82, review: '33년 주기로 얽힌 네 가족의 비밀을 치밀하게 회수하는 미스터리 걸작.' },
        { cat: 'movie', title: '나이브스 아웃', creator: '라이언 존슨', match: 94, ott: '넷플릭스', rt: 97, meta: 82, review: '고전 추리극의 쾌감을 현대적 위트로 비튼 완벽한 미스터리.' },
        { cat: 'book', title: '용의자 X의 헌신', creator: '히가시노 게이고', match: 95, ott: '밀리의 서재', aladin: 9.5, review: '완벽해 보이는 알리바이 뒤에 숨겨진 충격적이고 먹먹한 진실.' }
      ]
    },
    {
      id: 't_worldbuilding_fantasy',
      emoji: '🗺️',
      title: '방대한 세계관 · 판타지 모험',
      description: '거대한 지도와 고유한 규칙, 자유로운 선택이 살아 숨 쉬는 세계관 속 모험을 즐기시는 취향입니다.',
      keywords: ['젤다', '발더스', 'rpg', '세계관', '판타지', '모험', '왕국', '엘든', '반지'],
      recommendations: [
        { cat: 'game', title: '엘든 링', creator: '프롬소프트웨어', match: 98, ott: 'Steam', meta: 96, review: '미지의 땅을 자유롭게 탐색하며 신화를 써 내려가는 오픈월드 대작.' },
        { cat: 'drama', title: '아케인', creator: '포티셰 프로덕션', match: 97, ott: '넷플릭스', rt: 100, meta: 88, review: '필트오버와 자운의 대립을 압도적 서사와 작화로 빚어낸 판타지.' },
        { cat: 'movie', title: '반지의 제왕: 왕의 귀환', creator: '피터 잭슨', match: 99, ott: '쿠팡플레이', rt: 94, meta: 94, review: '하이 판타지 세계관 영화화의 영원한 기준점.' },
        { cat: 'book', title: '눈물을 마시는 새', creator: '이영도', match: 96, ott: '종이책', aladin: 9.7, review: '독창적인 네 종족과 철학적 서사가 빛나는 한국 판타지의 정점.' }
      ]
    },
    {
      id: 't_visual_artwork',
      emoji: '🎨',
      title: '감각적 비주얼 · 아트워크',
      description: '매 프레임이 화보처럼 설계된 미장센과 실험적인 색채·애니메이션 연출에 높은 점수를 주셨습니다.',
      keywords: ['스파이더맨', '유니버스', '애니', '비주얼', '프레임', '아트', '블레이드', '네온', '미학'],
      recommendations: [
        { cat: 'game', title: '하데스', creator: '슈퍼자이언트 게임즈', match: 96, ott: 'Switch', meta: 93, review: '강렬한 일러스트와 속도감 넘치는 액션이 어우러진 로그라이크.' },
        { cat: 'drama', title: '러브, 데스 + 로봇', creator: '팀 밀러', match: 94, ott: '넷플릭스', rt: 86, meta: 78, review: '전 세계 최정상 스튜디오들이 선보이는 실험적 비주얼 앤솔로지.' },
        { cat: 'movie', title: '스파이더맨: 뉴 유니버스', creator: '밥 퍼시케티', match: 98, ott: '넷플릭스', rt: 97, meta: 87, review: '코믹북 질감을 스크린 위에 살아 숨 쉬게 만든 혁신적 애니메이션.' },
        { cat: 'book', title: '보이지 않는 도시들', creator: '이탈로 칼비노', match: 92, ott: '종이책', aladin: 9.1, review: '마르코 폴로가 들려주는 환상 속 도시들의 시적인 풍경화.' }
      ]
    },
    {
      id: 't_class_satire',
      emoji: '🪜',
      title: '날카로운 계급 · 사회 우화',
      description: '일상의 공간과 시스템 속에 숨은 계급 구조와 인간 본성을 예리하게 파헤치는 블랙 코미디·우화에 끌리시네요.',
      keywords: ['기생충', '설국열차', '단절', '세브란스', '계급', '우화', '블랙', '풍자'],
      recommendations: [
        { cat: 'game', title: '페이퍼즈 플리즈', creator: '루카스 포프', match: 94, ott: 'Steam', meta: 85, review: '국경 검문소 심사관이 되어 체제와 양심 사이에서 선택하는 명작.' },
        { cat: 'drama', title: '석세션', creator: '제시 암스트롱', match: 97, ott: '쿠팡플레이', rt: 95, meta: 89, review: '거대 미디어 제국 후계 자리를 둘러싼 최상류층의 냉혹한 블랙 코미디.' },
        { cat: 'movie', title: '슬픔의 삼각형', creator: '루벤 외스틀룬드', match: 93, ott: '티빙', rt: 72, meta: 63, review: '호화 크루즈와 무인도에서 뒤집히는 권력과 계급의 신랄한 풍자.' },
        { cat: 'book', title: '동물농장', creator: '조지 오웰', match: 95, ott: '밀리의 서재', aladin: 9.4, review: '권력의 변질과 계급의 탄생을 가장 명쾌하게 그려낸 고전 우화.' }
      ]
    },
    {
      id: 't_neon_cyberpunk',
      emoji: '🌃',
      title: '네온 디스토피아 · 기술과 인간',
      description: '고도로 발달한 기술 문명 속에서 오히려 외로워진 인간의 정체성과 기억을 묻는 사이버펑크 감성입니다.',
      keywords: ['블레이드', '2049', '사이버', '네온', '디스토피아', '인공지능', '기억', '단절'],
      recommendations: [
        { cat: 'game', title: '사이버펑크 2077: 팬텀 리버티', creator: 'CD 프로젝트 레드', match: 97, ott: 'Steam', meta: 89, review: '네온 빛 나이트 시티에서 펼치는 첩보 스릴러와 인간성 탐구.' },
        { cat: 'drama', title: '블랙 미러', creator: '찰리 브루커', match: 95, ott: '넷플릭스', rt: 83, meta: 76, review: '근미래 기술이 인간의 욕망과 만났을 때 벌어지는 서늘한 우화.' },
        { cat: 'movie', title: '그녀 (Her)', creator: '스파이크 존즈', match: 96, ott: '웨이브', rt: 95, meta: 91, review: 'AI 운영체제와의 사랑을 통해 고독과 관계의 본질을 묻는 멜로 SF.' },
        { cat: 'book', title: '안드로이드는 전기양의 꿈을 꾸는가?', creator: '필립 K. 딕', match: 94, ott: '종이책', aladin: 9.1, review: '블레이드 러너의 원작으로 인간다움의 기준을 파고드는 SF 고전.' }
      ]
    },
    {
      id: 't_genius_obsession',
      emoji: '🔥',
      title: '천재의 고뇌 · 집념의 기록',
      description: '하나의 목표에 모든 것을 걸고 돌파해 내는 인물의 광기와 고독, 실존적 무게감을 다룬 작품들을 좋아하십니다.',
      keywords: ['오펜하이머', '살인의', '마션', '헤일메리', '과학자', '집념', '실화'],
      recommendations: [
        { cat: 'game', title: '커벌 스페이스 프로그램', creator: '스쿼드', match: 92, ott: 'Steam', meta: 88, review: '수많은 시행착오 끝에 로켓 궤도를 완성하는 공학적 집념의 쾌감.' },
        { cat: 'drama', title: '체르노빌', creator: '크레이그 메이진', match: 98, ott: '티빙', rt: 95, meta: 82, review: '거대한 재난 앞에서 진실을 규명하려는 과학자들의 묵직한 사투.' },
        { cat: 'movie', title: '위플래쉬', creator: '데이미언 셔젤', match: 97, ott: '넷플릭스', rt: 94, meta: 89, review: '완벽을 향한 광기와 집념이 충돌하는 숨 막히는 심리 드라마.' },
        { cat: 'book', title: '파인만 씨, 농담도 잘하시네!', creator: '리처드 파인만', match: 93, ott: '종이책', aladin: 9.5, review: '천재 물리학자의 호기심과 유쾌한 문제 해결 정신이 담긴 자서전.' }
      ]
    },
    {
      id: 't_sound_ost',
      emoji: '🎧',
      title: '귀호강 사운드 · 압도적 OST',
      description: '음악과 음향 연출이 서사의 절반 이상을 완성하며 여운을 오래 남기는 작품들에 특히 높은 애정을 보이십니다.',
      keywords: ['음악', 'ost', '사운드', '아이맥스', '돌비', '유니버스', '오펜하이머', '젤다'],
      recommendations: [
        { cat: 'game', title: '니어: 오토마타', creator: '플래티넘게임즈', match: 96, ott: 'Steam', meta: 88, review: '폐허의 세계관과 몽환적인 보컬 OST가 완벽히 하나가 되는 액션 RPG.' },
        { cat: 'drama', title: '더 베어', creator: '크리스토퍼 스토러', match: 94, ott: '디즈니+', rt: 96, meta: 88, review: '주방의 소음과 감각적인 선곡이 심장 박동을 끌어올리는 드라마.' },
        { cat: 'movie', title: '베이비 드라이버', creator: '에드가 라이트', match: 95, ott: '넷플릭스', rt: 92, meta: 86, review: '총성과 엔진 소리까지 음악의 비트에 맞춘 스타일리시 액션.' },
        { cat: 'book', title: '상실의 시대', creator: '무라카미 하루키', match: 91, ott: '종이책', aladin: 9.0, review: '비틀즈의 선율처럼 청춘의 고독과 여운이 흐르는 스테디셀러.' }
      ]
    },
    {
      id: 't_survival_problem',
      emoji: '🧭',
      title: '극한 생존 · 두뇌 돌파극',
      description: '절체절명의 위기 상황에서도 논리와 창의력, 지식으로 활로를 뚫어내는 카타르시스를 즐기시는 취향입니다.',
      keywords: ['마션', '헤일메리', '생존', '설국열차', '문제', '해결', '달'],
      recommendations: [
        { cat: 'game', title: '서브노티카', creator: '언노운 월즈', match: 96, ott: 'Steam', meta: 87, review: '미지의 외계 바다에 불시착해 자원을 탐사하고 탈출선을 짓는 생존극.' },
        { cat: 'drama', title: '사일로', creator: '그레이엄 요스트', match: 94, ott: 'Apple TV+', rt: 88, meta: 75, review: '지하 144층 폐쇄 도시의 금기를 깨고 바깥세상의 진실을 찾는 생존 미스터리.' },
        { cat: 'movie', title: '그래비티', creator: '알폰소 쿠아론', match: 97, ott: '쿠팡플레이', rt: 96, meta: 96, review: '무중력 우주 한가운데 홀로 남겨진 90분간의 숨 막히는 귀환 사투.' },
        { cat: 'book', title: '월드워 Z', creator: '맥스 브룩스', match: 92, ott: '밀리의 서재', aladin: 9.3, review: '인류 멸망 위기 속 각국의 생존 전략을 다큐멘터리처럼 엮은 걸작.' }
      ]
    },
    {
      id: 't_human_connection',
      emoji: '🌌',
      title: '경계를 넘는 소통 · 깊은 여운',
      description: '종족과 언어, 시공간을 초월해 서로를 이해하게 되는 순간의 뭉클한 휴머니즘을 소중히 여기시네요.',
      keywords: ['컨택트', '헤일메리', '언어', '우정', '관계', '기억'],
      recommendations: [
        { cat: 'game', title: '저니 (Journey)', creator: '댓게임컴퍼니', match: 95, ott: 'PS5', meta: 92, review: '말 한마디 없이 광활한 사막을 함께 건너며 교감하는 예술적 모험.' },
        { cat: 'drama', title: '나의 아저씨', creator: '김원석', match: 98, ott: '티빙', rt: 95, meta: 88, review: '삶의 무게를 견디는 인물들이 서로의 구원이 되어주는 인생 드라마.' },
        { cat: 'movie', title: '패스트 라이브즈', creator: '셀린 송', match: 95, ott: '넷플릭스', rt: 95, meta: 94, review: '시간과 바다를 건너 다시 마주한 인연의 여운을 섬세하게 그린 작품.' },
        { cat: 'book', title: '네 인생의 이야기', creator: '테드 창', match: 97, ott: '종이책', aladin: 9.5, review: '영화 컨택트의 원작을 포함한 사유 깊고 서정적인 하드 SF 단편집.' }
      ]
    },
    {
      id: 't_choice_branching',
      emoji: '🎲',
      title: '나만의 선택 · 분기형 서사',
      description: '정해진 길 대신 플레이어와 관객의 해석·선택에 따라 결과가 달라지는 입체적 서사를 선호하십니다.',
      keywords: ['발더스', '젤다', '선택', '자유', 'rpg', '단절'],
      recommendations: [
        { cat: 'game', title: '디트로이트: 비컴 휴먼', creator: '퀀틱 드림', match: 96, ott: 'Steam', meta: 78, review: '매 순간의 선택이 안드로이드와 인류의 운명을 가르는 인터랙티브 드라마.' },
        { cat: 'drama', title: '웨스트월드', creator: '조너선 놀란', match: 93, ott: '쿠팡플레이', rt: 80, meta: 74, review: '자유의지를 자각한 AI 호스트들의 반란을 다룬 철학적 SF 스릴러.' },
        { cat: 'movie', title: '에브리씽 에브리웨어 올 앳 원스', creator: '다니엘스', match: 97, ott: '티빙', rt: 94, meta: 81, review: '수만 갈래 다중우주의 선택지 속에서 다정함의 의미를 찾아내는 걸작.' },
        { cat: 'book', title: '미드나잇 라이브러리', creator: '매트 헤이그', match: 92, ott: '밀리의 서재', aladin: 9.1, review: '후회했던 다른 선택의 삶들을 직접 살아보며 현재를 긍정하는 소설.' }
      ]
    },
    {
      id: 't_korean_masterpiece',
      emoji: '🎬',
      title: '한국 스토리텔링의 정점',
      description: '한국적 정서와 디테일한 연출, 사회적 통찰이 결합된 웰메이드 K-콘텐츠에 높은 신뢰를 가지고 계십니다.',
      keywords: ['기생충', '살인의', '설국열차', '봉준호'],
      recommendations: [
        { cat: 'game', title: '산나비', creator: '원더포션', match: 96, ott: 'Steam', meta: 86, review: '조선 사이버펑크 세계관과 뜨거운 부성애 서사가 빛나는 국산 인디 명작.' },
        { cat: 'drama', title: '시그널', creator: '김원석', match: 98, ott: '티빙', rt: 95, meta: 85, review: '과거와 현재를 잇는 무전기로 미제 사건을 추적하는 한국 장르물의 전설.' },
        { cat: 'movie', title: '헤어질 결심', creator: '박찬욱', match: 97, ott: '넷플릭스', rt: 94, meta: 88, review: '미결과 사랑의 경계를 우아하고 매혹적인 미장센으로 빚어낸 멜로 수사극.' },
        { cat: 'book', title: '소년이 온다', creator: '한강', match: 98, ott: '종이책', aladin: 9.8, review: '역사의 비극과 인간의 존엄을 시적이고 강렬한 문장으로 새긴 걸작.' }
      ]
    }
  ];

  const CREATOR_KNOWLEDGE = {
    '드니 빌뇌브': {
      role: '영화감독 · 각본가',
      origin: '캐나다 · 1967년생',
      genre: '하드 SF · 미스터리',
      photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Denis_Villeneuve_Cannes_2018.jpg/440px-Denis_Villeneuve_Cannes_2018.jpg',
      bio: '압도적인 공간감의 미장센과 절제된 대사, 묵직한 사운드스케이프로 관객을 세계관 깊숙이 몰입시키는 현대 SF 영화의 대표적 거장입니다.',
      trivia
