(() => {
  "use strict";

  const PRODUCTS = [
    {
      id: "hodu-owl-original",
      category: "owl",
      badge: "SIGNATURE",
      badgeYellow: true,
      tone: "is-yellow",
      arSupported: true,
      detailUrl: "./detail.html",
      title: "[NEW] 보보 랜턴 블루투스 무선 스피커",
      desc: "보담의 시그니처 포터블 오브제. 두 눈의 프로스트 렌즈에서 2700K 웜 옐로우 빛이 뻗어나오며, 가동형 눈꺼풀로 빛 각도를 ±35° 조절할 수 있고 블루투스 스피커 기능을 지원합니다.",
      discount: 0,
      price: 45800,
      origPrice: 45800,
      img: "./assets/owl-semi-side.png",
      cardImg: "./assets/cards/card-owl.jpg?v=2",
      owlViews: true,
      highlights: [
        "구형 프로스트 렌즈 + 가동형 눈꺼풀 (±35° 눈빛 각도 조절)",
        "3단계 터치 밝기 조절 (2700K 웜 옐로우 무드 라이트)",
        "천연 월넛 우드 아치 손잡이 & USB-C 무선 최대 12시간"
      ]
    },
    {
      id: "koala-bluetooth-speaker",
      category: "tech",
      badge: "AUDIO",
      badgeYellow: false,
      tone: "is-brown",
      arSupported: false,
      title: "코지 코알라 우드 블루투스 스피커",
      desc: "포근한 코코아 브라운 펠트 바디와 패브릭 스피커 그릴, 월넛 우드 베이스의 브라스 볼륨 노브가 어우러진 무선 블루투스 스피커입니다.",
      discount: 0,
      price: 438000,
      origPrice: 438000,
      img: "./assets/products/koala-speaker.png?v=2",
      cardImg: "./assets/cards/card-koala.jpg?v=2",
      owlViews: false,
      highlights: [
        "360° 풀레인지 사운드 & 패브릭 어쿠스틱 그릴",
        "아날로그 감성의 브라스 로터리 볼륨 다이얼",
        "블루투스 5.3 연결 · 완충 시 최대 14시간 재생"
      ]
    },
    {
      id: "acorn-aroma-diffuser",
      category: "fragrance",
      badge: "SCENT",
      badgeYellow: true,
      tone: "is-yellow",
      arSupported: false,
      title: "도토리 월넛 스톤 아로마 디퓨저",
      desc: "천연 월넛 원목 뚜껑과 황동 링, 매트한 크림 세라믹 보틀에 우드 리드 스틱을 꽂아 숲속 향기를 채우는 실내 디퓨저입니다.",
      discount: 10,
      price: 38700,
      origPrice: 43000,
      img: "./assets/products/acorn-diffuser.png",
      cardImg: "./assets/cards/card-acorn.jpg?v=2",
      owlViews: false,
      highlights: [
        "시더우드 · 샌달우드 · 화이트 머스크 시그니처 블렌드 (120ml)",
        "천연 우드 리드 스틱 4ea + 월넛 캡 리필 가능 구조",
        "침실 협탁과 현관에 어울리는 오브제 실루엣"
      ]
    },
    {
      id: "chick-desk-clock",
      category: "desk",
      badge: "CLOCK",
      badgeYellow: true,
      tone: "is-yellow",
      arSupported: false,
      title: "병아리 에그 아날로그 탁상시계",
      desc: "깨진 흰 달걀 세라믹 컵 속 버터 옐로우 병아리 바디에 무소음 아날로그 시계를 담은 귀여운 침대 옆 탁상시계입니다.",
      discount: 15,
      price: 36500,
      origPrice: 43000,
      img: "./assets/products/chick-clock.png?v=3",
      cardImg: "./assets/cards/card-chick.jpg?v=2",
      owlViews: false,
      highlights: [
        "초침 소리가 들리지 않는 저소음 스윕 무브먼트",
        "월넛 우드 시·분침과 브라스 인덱스 베젤 마감",
        "부드러운 벨소리 모닝 알람 기능 지원"
      ]
    },
    {
      id: "mushroom-storage-tray",
      category: "desk",
      badge: "ORGANIZER",
      badgeYellow: false,
      tone: "is-brown",
      arSupported: false,
      title: "포레스트 월넛 버섯 뚜껑 수납함",
      desc: "월넛 우드 버섯 갓 뚜껑을 열면 반지, 열쇠, 이어폰 등 작은 소품을 깔끔하게 보관할 수 있는 세라믹 데스크 오거나이저입니다.",
      discount: 10,
      price: 43200,
      origPrice: 48000,
      img: "./assets/products/mushroom-tray.png?v=3",
      cardImg: "./assets/cards/card-mushroom.jpg?v=4",
      owlViews: false,
      highlights: [
        "뚜껑을 닫아 먼지 없이 보관하는 투피스 수납 구조",
        "내부 스크래치 방지 스웨이드 패드 & 브라스 림",
        "협탁 위 액세서리·차키 트레이로 활용 가능"
      ]
    },
    {
      id: "hedgehog-felt-bookend",
      category: "desk",
      badge: "STUDY",
      badgeYellow: false,
      tone: "",
      arSupported: false,
      title: "밤송이 고슴도치 펠트 북엔드",
      desc: "층층이 겹친 코코아 브라운 펠트 가시와 묵직한 월넛 원목 L자 지지대가 침대 옆 읽던 책을 든든하게 받쳐주는 북엔드입니다.",
      discount: 12,
      price: 41300,
      origPrice: 47000,
      img: "./assets/products/hedgehog-bookend.png?v=2",
      cardImg: "./assets/cards/card-hedgehog.jpg?v=4",
      owlViews: false,
      highlights: [
        "하단 스틸 웨이트 내장으로 두꺼운 양장본도 안정적 고정",
        "천연 월넛 원목 지지대 + 브라스 리벳 포인트",
        "미끄럼 방지 실리콘 패드 부착"
      ]
    },
    {
      id: "mooncloud-mug-set",
      category: "living",
      badge: "TEAWARE",
      badgeYellow: true,
      tone: "is-yellow",
      arSupported: false,
      title: "달님 구름 세라믹 머그 & 월넛 트레이 세트",
      desc: "초승달 양각 머그와 포근한 구름 머그에 천연 월넛 우드 뚜껑과 손잡이, 곡선 원목 트레이와 티스푼까지 모두 담은 프리미엄 티타임 세트입니다.",
      discount: 15,
      price: 38200,
      origPrice: 45000,
      img: "./assets/products/mooncloud-mug.png?v=3",
      cardImg: "./assets/cards/card-mug.jpg?v=3",
      owlViews: false,
      highlights: [
        "도톰한 무광 스톤웨어 머그 2종 + 월넛 우드 뚜껑 & 핸들",
        "유기적 곡선의 천연 월넛 트레이 & 우드 스푼 2ea 포함",
        "집들이·결혼 선물용 패브릭 리본 패키지 제공"
      ]
    },
    {
      id: "bunny-walnut-dock",
      category: "tech",
      badge: "ACC",
      badgeYellow: false,
      tone: "is-brown",
      arSupported: false,
      title: "바니 이어 월넛 무선 충전 트레이",
      desc: "화이트·옐로우 토끼 귀 홀더가 달린 원목 트레이로, 스마트폰 무선 충전과 소품 보관을 한 번에 해결합니다.",
      discount: 0,
      price: 28000,
      origPrice: 28000,
      img: "./assets/products/bunny-dock.png?v=2",
      cardImg: "./assets/cards/card-bunny.jpg?v=4",
      owlViews: false,
      highlights: [
        "15W 고속 무선 충전 코일 & 브라스 링 가이드",
        "토끼 귀 부분에 반지·케이블 거치 가능",
        "보보 랜턴 블루투스 무선 스피커와 완벽하게 어울리는 월넛 컬러"
      ]
    }
  ];

  const HERO_SLIDES = [
    {
      title: "보보 랜턴 블루투스 무선 스피커",
      sub: "핸드크래프트 울 펠트 부엉이<br />무선 스피커 &amp; 무드 나이트라이트",
      img: "./assets/owl-front.png",
      view: "front",
      isOwl: true,
      productId: "hodu-owl-original",
      callouts: [
        {
          id: "handle",
          side: "left",
          ax: 28, ay: 25, ex: 14, ey: 15,
          zone: { l: 15, t: 6, w: 70, h: 29 },
          title: "월넛 우드 핸들",
          text: "부드러운 원목 아치 손잡이로 가볍게 들고 이동"
        },
        {
          id: "eyes",
          side: "right",
          ax: 60, ay: 52, ex: 79, ey: 36,
          zone: { l: 24, t: 35, w: 52, h: 24 },
          title: "눈빛 · 각도 조절",
          text: "2700K 구형 빛 · ±35° 각도 조절 & 3단 밝기"
        },
        {
          id: "body",
          side: "left",
          ax: 33, ay: 72, ex: 15, ey: 72,
          zone: { l: 18, t: 59, w: 64, h: 20 },
          title: "울 펠트 바디 & 무드등",
          text: "포근한 털 질감 바디와 은은한 침실 무드 빛"
        },
        {
          id: "base",
          side: "right",
          ax: 62, ay: 87, ex: 80, ey: 86,
          zone: { l: 20, t: 79, w: 60, h: 18 },
          title: "스피커 · USB-C 충전",
          text: "블루투스 무선 스피커 · 완충 시 12시간 사용"
        }
      ]
    },
    {
      title: "달님 구름 세라믹 머그 &amp; 트레이 세트",
      sub: "월넛 우드 뚜껑·손잡이 세라믹 머그 2종과<br />원목 트레이·티스푼이 어우러진 티타임 세트",
      img: "./assets/products/mooncloud-mug.png?v=3",
      view: "product",
      isOwl: false,
      productId: "mooncloud-mug-set",
      callouts: [
        {
          id: "lid",
          side: "left",
          ax: 28, ay: 28, ex: 14, ey: 20,
          zone: { l: 14, t: 20, w: 56, h: 18 },
          title: "달 · 구름 월넛 우드 뚜껑",
          text: "초승달·구름 손잡이 원목 뚜껑으로 온기 유지"
        },
        {
          id: "handle",
          side: "right",
          ax: 83, ay: 48, ex: 89, ey: 34,
          zone: { l: 70, t: 34, w: 22, h: 26 },
          title: "곡선 월넛 우드 손잡이",
          text: "손가락에 포근하게 감기는 천연 월넛 핸들"
        },
        {
          id: "body",
          side: "left",
          ax: 30, ay: 48, ex: 13, ey: 56,
          zone: { l: 14, t: 38, w: 56, h: 22 },
          title: "무광 스톤웨어 세라믹",
          text: "달 양각·구름 쉐입의 따뜻한 도자기 머그"
        },
        {
          id: "tray",
          side: "right",
          ax: 66, ay: 68, ex: 83, ey: 76,
          zone: { l: 8, t: 60, w: 84, h: 22 },
          title: "월넛 트레이 &amp; 우드 스푼",
          text: "곡선 원목 트레이와 우드 티스푼 풀세트 구성"
        }
      ]
    },
    {
      title: "도토리 월넛 스톤 디퓨저",
      sub: "천연 월넛 원목 캡과 매트 세라믹에 담긴<br />은은한 숲속 우디 아로마 오브제",
      img: "./assets/products/acorn-diffuser.png",
      view: "product",
      isOwl: false,
      productId: "acorn-aroma-diffuser",
      callouts: [
        {
          id: "sticks",
          side: "left",
          ax: 38, ay: 22, ex: 17, ey: 16,
          zone: { l: 20, t: 6, w: 60, h: 34 },
          title: "천연 우드 리드 스틱",
          text: "리드 4개로 은은하고 깊게 퍼지는 숲속 발향"
        },
        {
          id: "cap",
          side: "right",
          ax: 63, ay: 52, ex: 82, ey: 42,
          zone: { l: 24, t: 40, w: 52, h: 22 },
          title: "도토리 월넛 원목 캡",
          text: "자연 나뭇결의 월넛 뚜껑 & 브라스 링 포인트"
        },
        {
          id: "bottle",
          side: "left",
          ax: 36, ay: 74, ex: 16, ey: 74,
          zone: { l: 24, t: 62, w: 52, h: 18 },
          title: "매트 크림 세라믹",
          text: "시더우드 · 샌달우드 · 머스크 시그니처 향기"
        },
        {
          id: "refill",
          side: "right",
          ax: 58, ay: 86, ex: 80, ey: 86,
          zone: { l: 28, t: 80, w: 44, h: 16 },
          title: "120ml 리필 오일 구조",
          text: "오일만 교체해 오래 쓰는 친환경 리빙 오브제"
        }
      ]
    },
    {
      title: "병아리 에그 아날로그 탁상시계",
      sub: "포근한 달걀 세라믹 컵 속 버터 옐로우<br />저소음 스윕 무브먼트 침실 시계",
      img: "./assets/products/chick-clock.png?v=3",
      view: "product",
      isOwl: false,
      productId: "chick-desk-clock",
      callouts: [
        {
          id: "head",
          side: "left",
          ax: 42, ay: 27, ex: 18, ey: 20,
          zone: { l: 22, t: 13, w: 32, h: 35 },
          title: "버터 옐로우 병아리 바디",
          text: "보송한 소프트 매트 질감의 귀여운 캐릭터 디자인"
        },
        {
          id: "alarm",
          side: "right",
          ax: 60, ay: 35, ex: 82, ey: 28,
          zone: { l: 54, t: 16, w: 26, h: 32 },
          title: "부드러운 모닝 알람",
          text: "아침을 편안하게 깨워주는 감성 벨소리 알람"
        },
        {
          id: "shell",
          side: "left",
          ax: 30, ay: 63, ex: 14, ey: 64,
          zone: { l: 22, t: 48, w: 20, h: 38 },
          title: "매트 화이트 에그 쉘",
          text: "깨진 달걀 껍질 감성의 부드러운 세라믹 컵"
        },
        {
          id: "clock",
          side: "right",
          ax: 56, ay: 71, ex: 80, ey: 74,
          zone: { l: 42, t: 50, w: 36, h: 38 },
          title: "월넛 · 브라스 무소음 시계",
          text: "초침 소음 ZERO · 원목 베젤 & 투명 유리 렌즈"
        }
      ]
    },
    {
      title: "포레스트 월넛 버섯 수납함",
      sub: "월넛 원목 갓 뚜껑과 세라믹 바디로 완성한<br />데스크 &amp; 협탁 소품 오거나이저",
      img: "./assets/products/mushroom-tray.png?v=3",
      view: "product",
      isOwl: false,
      productId: "mushroom-storage-tray",
      callouts: [
        {
          id: "lid",
          side: "left",
          ax: 38, ay: 26, ex: 15, ey: 18,
          zone: { l: 20, t: 10, w: 62, h: 30 },
          title: "월넛 원목 갓 뚜껑",
          text: "천연 월넛에 크림 우드 도트를 상감한 넓은 덮개"
        },
        {
          id: "tray",
          side: "right",
          ax: 58, ay: 48, ex: 82, ey: 44,
          zone: { l: 28, t: 40, w: 44, h: 18 },
          title: "브라스 림 &amp; 스웨이드 수납",
          text: "반지·열쇠 흠집 방지 스웨이드 패드 & 황동 림"
        },
        {
          id: "body",
          side: "left",
          ax: 34, ay: 70, ex: 14, ey: 70,
          zone: { l: 24, t: 58, w: 52, h: 21 },
          title: "스마일 세라믹 바디",
          text: "노란 볼터치가 귀여운 매트 크림 도자기 용기"
        },
        {
          id: "bottom",
          side: "right",
          ax: 62, ay: 86, ex: 80, ey: 85,
          zone: { l: 28, t: 79, w: 44, h: 14 },
          title: "안정적 하단 마감",
          text: "미끄럼 걱정 없는 논슬립 바닥 마감 처리"
        }
      ]
    },
    {
      title: "밤송이 고슴도치 펠트 북엔드",
      sub: "코코아 브라운 펠트 질감과 묵직한 월넛 지지대로<br />서재를 채우는 감성 북엔드 오브제",
      img: "./assets/products/hedgehog-bookend.png?v=2",
      view: "product",
      isOwl: false,
      productId: "hedgehog-felt-bookend",
      callouts: [
        {
          id: "bracket",
          side: "left",
          ax: 41, ay: 34, ex: 14, ey: 22,
          zone: { l: 12, t: 18, w: 38, h: 60 },
          title: "월넛 L자 원목 지지대",
          text: "두꺼운 양장본도 흔들림 없이 든든하게 고정"
        },
        {
          id: "handle",
          side: "right",
          ax: 64, ay: 38, ex: 83, ey: 26,
          zone: { l: 50, t: 32, w: 28, h: 18 },
          title: "월넛 아치 핸들 &amp; 리벳",
          text: "이동이 간편한 원목 손잡이와 브라스 리벳"
        },
        {
          id: "felt",
          side: "left",
          ax: 53, ay: 60, ex: 14, ey: 68,
          zone: { l: 50, t: 50, w: 36, h: 22 },
          title: "울 펠트 가시 질감",
          text: "층층이 수놓은 코코아 브라운 펠트 & 우드 코"
        },
        {
          id: "weight",
          side: "right",
          ax: 73, ay: 78, ex: 84, ey: 82,
          zone: { l: 36, t: 72, w: 54, h: 14 },
          title: "고중량 스틸 웨이트 베이스",
          text: "하단 무게추 내장 & 미끄럼 방지 실리콘 패드"
        }
      ]
    },
    {
      title: "바니 이어 월넛 무선 충전 트레이",
      sub: "15W 고속 무선 충전과 토끼 귀 홀더를 더한<br />실용적인 원목 협탁 트레이",
      img: "./assets/products/bunny-dock.png?v=2",
      view: "product",
      isOwl: false,
      productId: "bunny-walnut-dock",
      callouts: [
        {
          id: "ears",
          side: "right",
          ax: 71, ay: 27, ex: 85, ey: 20,
          zone: { l: 52, t: 10, w: 36, h: 32 },
          title: "세라믹 바니 이어 홀더",
          text: "반지 · 팔찌 · 케이블을 걸어두는 도자기 토끼 귀"
        },
        {
          id: "frame",
          side: "left",
          ax: 20, ay: 48, ex: 10, ey: 34,
          zone: { l: 8, t: 32, w: 24, h: 30 },
          title: "천연 월넛 원목 프레임",
          text: "부드럽게 라운딩 가공된 아메리칸 월넛 테두리"
        },
        {
          id: "led",
          side: "left",
          ax: 37, ay: 64, ex: 13, ey: 69,
          zone: { l: 12, t: 62, w: 36, h: 24 },
          title: "수면 친화 충전 LED",
          text: "눈부심 없이 은은하게 켜지는 충전 상태등"
        },
        {
          id: "coil",
          side: "right",
          ax: 56, ay: 56, ex: 83, ey: 74,
          zone: { l: 32, t: 42, w: 54, h: 34 },
          title: "15W 고속 무선 충전",
          text: "페블 가죽 패드 & 브라스 링 가이드 즉시 충전"
        }
      ]
    },
    {
      title: "코지 코알라 우드 스피커",
      sub: "포근한 울 펠트 바디와 월넛 베이스가 어우러진<br />따뜻한 감성의 블루투스 스피커",
      img: "./assets/products/koala-speaker.png?v=2",
      view: "product",
      isOwl: false,
      productId: "koala-bluetooth-speaker",
      callouts: [
        {
          id: "ears",
          side: "left",
          ax: 34, ay: 24, ex: 14, ey: 17,
          zone: { l: 20, t: 11, w: 58, h: 23 },
          title: "핸드크래프트 울 펠트",
          text: "포근한 코코아 브라운 털 질감의 펠트 바디"
        },
        {
          id: "bt",
          side: "right",
          ax: 62, ay: 37, ex: 82, ey: 31,
          zone: { l: 26, t: 34, w: 50, h: 18 },
          title: "블루투스 5.3 무선",
          text: "안정적인 무선 연결 · 완충 시 최대 14시간 재생"
        },
        {
          id: "grille",
          side: "left",
          ax: 46, ay: 63, ex: 14, ey: 65,
          zone: { l: 24, t: 52, w: 52, h: 22 },
          title: "어쿠스틱 패브릭 그릴",
          text: "360° 풀레인지의 따뜻하고 선명한 입체 사운드"
        },
        {
          id: "knob",
          side: "right",
          ax: 65, ay: 83, ex: 82, ey: 84,
          zone: { l: 20, t: 74, w: 60, h: 20 },
          title: "월넛 받침 & 볼륨 노브",
          text: "아날로그 감성의 브라스 로터리 볼륨 & 충전 단자"
        }
      ]
    }
  ];

  const VIEW_IMAGES = {
    side: "./assets/owl-side.png",
    semi: "./assets/owl-semi-side.png",
    front: "./assets/owl-front.png",
    back: "./assets/owl-back.png",
    sheet: "./부엉이 샘플.png"
  };

  const state = {
    heroIndex: 0,
    heroLit: true,
    heroAngle: 15,
    simView: "side",
    simRotY: 270,
    simLevel: 2,
    simAngle: 15,
    filter: "all",
    searchQuery: "",
    cart: [],
    modalProduct: null,
    ar: {
      placed: true,
      dragging: false,
      carrying: false,
      x: 56.5,
      y: 58.8,
      rotY: 315,
      view: "semi",
      flipped: true,
      angle: 15,
      level: 2,
      time: "evening",
      scale: 100,
      autoPersp: true,
      autoSpin: false,
      carryTargetX: 56.5,
      carryTargetY: 58.8,
      cam: {
        x: 0,
        y: 0,
        z: 18,
        bob: 0,
        walkPhase: 0,
        looking: false
      }
    }
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const formatWon = (n) => `${n.toLocaleString("ko-KR")}원`;

  let toastTimer;
  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 2400);
  }

  // Build structural 3D Spherical Eyeball + Articulated Eyelid + Directional Beam SVG
  function renderSphericalEyeSocket(cx, cy, rx, ry, yawBiasX, angle, isLit, uid, suffix) {
    const idKey = `${uid}_${suffix}`;
    const rad = (angle * Math.PI) / 180;
    const t = Math.max(-1, Math.min(1, angle / 35)); // -1 up, 0 center, +1 down

    // 3D spherical pole shift & foreshortening
    const fy = (50 + Math.sin(rad) * 34).toFixed(1);
    const fx = (50 + yawBiasX * 18).toFixed(1);
    const coreCy = cy + ry * 0.44 * Math.sin(rad);
    const coreCx = cx + rx * yawBiasX * 0.14;
    const coreRx = rx * 0.56;
    const coreRy = ry * 0.56 * Math.max(0.42, Math.cos(rad * 0.9));

    // Articulated upper & lower curved eyelids wrapping over the sphere
    let upperEdge, lowerEdge;
    if (t >= 0) {
      // Tilting down: upper eyelid sweeps down over top hemisphere to block upward glare
      upperEdge = cy - ry * (1.06 - 1.16 * t);
      lowerEdge = cy + ry * (1.06 + 0.04 * t);
    } else {
      // Tilting up: lower eyelid rises over bottom hemisphere to aim glow upward
      upperEdge = cy - ry * (1.06 - 0.04 * t);
      lowerEdge = cy + ry * (1.06 + 1.16 * t);
    }

    const x0 = cx - rx * 1.18;
    const x1 = cx + rx * 1.18;
    const yTop = cy - ry * 1.3;
    const yBot = cy + ry * 1.3;
    const curveBulge = ry * 0.34;

    const upperLidPath = `M ${x0} ${yTop} L ${x1} ${yTop} L ${x1} ${upperEdge.toFixed(2)} Q ${cx} ${(upperEdge + curveBulge).toFixed(2)} ${x0} ${upperEdge.toFixed(2)} Z`;
    const upperShadowPath = `M ${x0} ${(upperEdge + 0.32).toFixed(2)} Q ${cx} ${(upperEdge + curveBulge + 0.38).toFixed(2)} ${x1} ${(upperEdge + 0.32).toFixed(2)}`;
    const lowerLidPath = `M ${x0} ${yBot} L ${x1} ${yBot} L ${x1} ${lowerEdge.toFixed(2)} Q ${cx} ${(lowerEdge - curveBulge).toFixed(2)} ${x0} ${lowerEdge.toFixed(2)} Z`;
    const lowerShadowPath = `M ${x0} ${(lowerEdge - 0.32).toFixed(2)} Q ${cx} ${(lowerEdge - curveBulge - 0.38).toFixed(2)} ${x1} ${(lowerEdge - 0.32).toFixed(2)}`;

    const sphereDefs = `
      <clipPath id="clip_${idKey}">
        <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>
      </clipPath>
      <radialGradient id="sphLit_${idKey}" cx="50%" cy="50%" fx="${fx}%" fy="${fy}%" r="58%">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="42%" stop-color="#FFF2AE"/>
        <stop offset="76%" stop-color="#F2BF3C"/>
        <stop offset="100%" stop-color="#7B6244"/>
      </radialGradient>
      <radialGradient id="sphOff_${idKey}" cx="50%" cy="50%" fx="${fx}%" fy="${fy}%" r="58%">
        <stop offset="0%" stop-color="#F9FBFE"/>
        <stop offset="55%" stop-color="#DCE2EC"/>
        <stop offset="86%" stop-color="#B9C3D3"/>
        <stop offset="100%" stop-color="#7F8A9C"/>
      </radialGradient>
    `;

    const sphereFill = isLit ? `url(#sphLit_${idKey})` : `url(#sphOff_${idKey})`;

    const socketMarkup = `
      <g clip-path="url(#clip_${idKey})">
        <!-- 3D Spherical Eyeball -->
        <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${sphereFill}"/>
        <!-- Internal Optical Lens Core (rotates along spherical meridian) -->
        <ellipse class="beam-only" cx="${coreCx.toFixed(2)}" cy="${coreCy.toFixed(2)}" rx="${coreRx.toFixed(2)}" ry="${coreRy.toFixed(2)}" fill="#FFFDF4" opacity="0.92"/>
        <!-- Spherical glass specular highlight -->
        <ellipse cx="${(cx - rx * 0.22 + rx * yawBiasX * 0.15).toFixed(2)}" cy="${(cy - ry * 0.35 + ry * 0.2 * Math.sin(rad)).toFixed(2)}" rx="${(rx * 0.24).toFixed(2)}" ry="${(ry * 0.14).toFixed(2)}" fill="#FFFFFF" opacity="${isLit ? 0.65 : 0.72}"/>

        <!-- Articulated Upper & Lower Curved Eyelids (눈꺼풀) -->
        <path d="${upperShadowPath}" fill="none" stroke="rgba(26,15,10,0.45)" stroke-width="0.65" stroke-linecap="round"/>
        <path d="${upperLidPath}" fill="url(#lidShell_${uid})"/>
        <path d="M ${x0} ${upperEdge.toFixed(2)} Q ${cx} ${(upperEdge + curveBulge).toFixed(2)} ${x1} ${upperEdge.toFixed(2)}" fill="none" stroke="#D2B49A" stroke-width="0.24" opacity="0.85"/>

        <path d="${lowerShadowPath}" fill="none" stroke="rgba(26,15,10,0.35)" stroke-width="0.55" stroke-linecap="round"/>
        <path d="${lowerLidPath}" fill="url(#lidShellBot_${uid})"/>
        <path d="M ${x0} ${lowerEdge.toFixed(2)} Q ${cx} ${(lowerEdge - curveBulge).toFixed(2)} ${x1} ${lowerEdge.toFixed(2)}" fill="none" stroke="#C7A68A" stroke-width="0.22" opacity="0.8"/>

        <!-- Recessed Socket Rim -->
        <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="rgba(45,28,18,0.42)" stroke-width="0.45"/>
      </g>
    `;

    return { defs: sphereDefs, markup: socketMarkup };
  }

  function buildEyeLightSvg(view, angle, isLit, uid) {
    const svgRot = -angle; // Side faces left: +userAngle (down) = -svgRot
    const rad = (angle * Math.PI) / 180;
    const t = Math.max(-1, Math.min(1, angle / 35));

    const sharedLidGrads = `
      <linearGradient id="lidShell_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#8C6B53"/>
        <stop offset="65%" stop-color="#604433"/>
        <stop offset="100%" stop-color="#3E2A1E"/>
      </linearGradient>
      <linearGradient id="lidShellBot_${uid}" x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stop-color="#83644D"/>
        <stop offset="70%" stop-color="#583D2D"/>
        <stop offset="100%" stop-color="#3A271B"/>
      </linearGradient>
    `;

    if (view === "side") {
      // Exact side inner socket: cx=31.3, cy=53.0, right rx=2.25, protruding front dome rx=3.1, ry=3.75
      const cx = 31.3, cy = 53.0, rxBack = 2.25, rxFront = 3.1, ry = 3.75;
      const fy = (50 + Math.sin(rad) * 34).toFixed(1);
      const visorAngle = svgRot;
      const socketPath = `M ${cx} ${cy - ry} A ${rxBack} ${ry} 0 0 1 ${cx} ${cy + ry} A ${rxFront} ${ry} 0 0 1 ${cx} ${cy - ry} Z`;
      return `
        <svg class="owl-light-svg" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            ${sharedLidGrads}
            <clipPath id="sideClip_${uid}">
              <path d="${socketPath}"/>
            </clipPath>
            <radialGradient id="sideSphLit_${uid}" cx="45%" cy="50%" fx="30%" fy="${fy}%" r="62%">
              <stop offset="0%" stop-color="#FFFFFF"/>
              <stop offset="44%" stop-color="#FFF2AE"/>
              <stop offset="78%" stop-color="#F2BF3C"/>
              <stop offset="100%" stop-color="#7B6244"/>
            </radialGradient>
            <radialGradient id="sideSphOff_${uid}" cx="45%" cy="50%" fx="30%" fy="${fy}%" r="62%">
              <stop offset="0%" stop-color="#F9FBFE"/>
              <stop offset="55%" stop-color="#DCE2EC"/>
              <stop offset="88%" stop-color="#B0BACB"/>
              <stop offset="100%" stop-color="#7A8596"/>
            </radialGradient>
            <linearGradient id="beamG_${uid}" x1="100%" y1="50%" x2="0%" y2="50%">
              <stop offset="0%" stop-color="#FFF6BD" stop-opacity="0.92"/>
              <stop offset="48%" stop-color="#F8D258" stop-opacity="0.42"/>
              <stop offset="100%" stop-color="#F8D258" stop-opacity="0"/>
            </linearGradient>
            <radialGradient id="sideHalo_${uid}" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#FFF5B8" stop-opacity="0.88"/>
              <stop offset="55%" stop-color="#F6C945" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#F6C945" stop-opacity="0"/>
            </radialGradient>
            <filter id="bSoft_${uid}" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.1"/>
            </filter>
          </defs>

          <!-- Directional Collimated Beam emerging cleanly from the pivoting spherical lens -->
          <g class="beam-only" transform="rotate(${visorAngle} ${cx} ${cy})">
            <polygon points="${cx - 1.3},${cy - 2.1} ${cx - 1.3},${cy + 2.1} -26,${cy + 22} -26,${cy - 22}" fill="url(#beamG_${uid})" filter="url(#bSoft_${uid})"/>
            <ellipse cx="${cx - 2.0}" cy="${cy}" rx="4.4" ry="5.4" fill="url(#sideHalo_${uid})" filter="url(#bSoft_${uid})"/>
          </g>

          <!-- Protruding Spherical Eyeball + Curved Concentric Eyelid Shells (synced with SPHERE & EYELID HUD) -->
          <g clip-path="url(#sideClip_${uid})">
            <path d="${socketPath}" fill="${isLit ? `url(#sideSphLit_${uid})` : `url(#sideSphOff_${uid})`}"/>
            <g transform="rotate(${visorAngle} ${cx} ${cy})">
              <!-- Internal Rotating LED Core facing outward -->
              <circle class="beam-only" cx="${(cx - 1.45).toFixed(2)}" cy="${cy}" r="1.35" fill="#FFFDF5" opacity="0.95"/>
              <ellipse cx="${(cx - 0.85).toFixed(2)}" cy="${(cy - 1.55).toFixed(2)}" rx="0.7" ry="0.45" fill="#FFFFFF" opacity="0.68"/>
              <!-- Curved Upper Eyelid Crescent Hood wrapping sphere rim -->
              <path d="M ${(cx - 3.6).toFixed(2)} ${(cy - 2.05).toFixed(2)} A 4.1 4.1 0 0 1 ${(cx + 3.0).toFixed(2)} ${(cy - 2.85).toFixed(2)} L ${(cx + 2.25).toFixed(2)} ${(cy - 2.15).toFixed(2)} A 2.95 2.95 0 0 0 ${(cx - 2.65).toFixed(2)} ${(cy - 1.55).toFixed(2)} Z" fill="url(#lidShell_${uid})"/>
              <path d="M ${(cx - 2.65).toFixed(2)} ${(cy - 1.55).toFixed(2)} A 2.95 2.95 0 0 1 ${(cx + 2.25).toFixed(2)} ${(cy - 2.15).toFixed(2)}" fill="none" stroke="#D5B89E" stroke-width="0.22"/>
              <!-- Curved Lower Eyelid Crescent Hood wrapping sphere rim -->
              <path d="M ${(cx - 3.6).toFixed(2)} ${(cy + 2.05).toFixed(2)} A 4.1 4.1 0 0 0 ${(cx + 3.0).toFixed(2)} ${(cy + 2.85).toFixed(2)} L ${(cx + 2.25).toFixed(2)} ${(cy + 2.15).toFixed(2)} A 2.95 2.95 0 0 1 ${(cx - 2.65).toFixed(2)} ${(cy + 1.55).toFixed(2)} Z" fill="url(#lidShellBot_${uid})"/>
              <path d="M ${(cx - 2.65).toFixed(2)} ${(cy + 1.55).toFixed(2)} A 2.95 2.95 0 0 0 ${(cx + 2.25).toFixed(2)} ${(cy + 2.15).toFixed(2)}" fill="none" stroke="#C8A98D" stroke-width="0.22"/>
            </g>
            <path d="${socketPath}" fill="none" stroke="rgba(45,28,18,0.42)" stroke-width="0.38"/>
          </g>
        </svg>
      `;
    }

    if (view === "semi") {
      // 3/4 Semi-side view (owl-semi-side.png): L=(55.8, 52.7, rx=3.95, ry=3.85), R=(70.5, 52.5, rx=2.15, ry=3.75)
      const eyeL = renderSphericalEyeSocket(55.8, 52.7, 3.95, 3.85, 0.25, angle, isLit, uid, "sL");
      const eyeR = renderSphericalEyeSocket(70.5, 52.5, 2.15, 3.75, 0.4, angle, isLit, uid, "sR");
      const beamY = 63 + angle * 0.45;
      return `
        <svg class="owl-light-svg" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            ${sharedLidGrads}
            ${eyeL.defs}
            ${eyeR.defs}
            <radialGradient id="semiBeam_${uid}" cx="45%" cy="25%" r="75%">
              <stop offset="0%" stop-color="#FFF5BD" stop-opacity="0.68"/>
              <stop offset="60%" stop-color="#F8D258" stop-opacity="0.24"/>
              <stop offset="100%" stop-color="#F8D258" stop-opacity="0"/>
            </radialGradient>
            <filter id="bSoft_${uid}" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.4"/>
            </filter>
          </defs>
          <g class="beam-only">
            <ellipse cx="64" cy="${beamY.toFixed(1)}" rx="25" ry="12" fill="url(#semiBeam_${uid})" filter="url(#bSoft_${uid})"/>
            <ellipse cx="56.5" cy="${(52.7 + t * 1.4).toFixed(1)}" rx="7.6" ry="6.2" fill="url(#semiBeam_${uid})" filter="url(#bSoft_${uid})"/>
            <ellipse cx="71.0" cy="${(52.5 + t * 1.4).toFixed(1)}" rx="5.2" ry="5.8" fill="url(#semiBeam_${uid})" filter="url(#bSoft_${uid})"/>
          </g>
          ${eyeL.markup}
          ${eyeR.markup}
        </svg>
      `;
    }

    if (view === "front") {
      // Exact front view (owl-front.png): L=(39.9, 52.65, r=3.85), R=(59.5, 52.65, r=3.85)
      const eyeL = renderSphericalEyeSocket(39.9, 52.65, 3.85, 3.85, 0, angle, isLit, uid, "fL");
      const eyeR = renderSphericalEyeSocket(59.5, 52.65, 3.85, 3.85, 0, angle, isLit, uid, "fR");
      const beamY = 63 + angle * 0.45;
      return `
        <svg class="owl-light-svg" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            ${sharedLidGrads}
            ${eyeL.defs}
            ${eyeR.defs}
            <radialGradient id="fBeam_${uid}" cx="50%" cy="25%" r="75%">
              <stop offset="0%" stop-color="#FFF5BD" stop-opacity="0.68"/>
              <stop offset="60%" stop-color="#F8D258" stop-opacity="0.24"/>
              <stop offset="100%" stop-color="#F8D258" stop-opacity="0"/>
            </radialGradient>
            <filter id="bSoft_${uid}" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.4"/>
            </filter>
          </defs>
          <g class="beam-only">
            <ellipse cx="50" cy="${beamY.toFixed(1)}" rx="28" ry="13" fill="url(#fBeam_${uid})" filter="url(#bSoft_${uid})"/>
            <circle cx="39.9" cy="${(52.65 + t * 1.4).toFixed(1)}" r="7.5" fill="url(#fBeam_${uid})" filter="url(#bSoft_${uid})"/>
            <circle cx="59.5" cy="${(52.65 + t * 1.4).toFixed(1)}" r="7.5" fill="url(#fBeam_${uid})" filter="url(#bSoft_${uid})"/>
          </g>
          ${eyeL.markup}
          ${eyeR.markup}
        </svg>
      `;
    }

    if (view === "back") {
      return `
        <svg class="owl-light-svg" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <radialGradient id="bGlow_${uid}" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#FFF5BD" stop-opacity="0.52"/>
              <stop offset="100%" stop-color="#F8D258" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <ellipse class="beam-only" cx="50" cy="84" rx="34" ry="8" fill="url(#bGlow_${uid})"/>
        </svg>
      `;
    }

    return "";
  }

  // Render live mechanical cross-section cutaway HUD (Spherical Lens + Eyelid Hood)
  function updateEyeMechHud(svg, cap, angle, level, uid = "sim") {
    if (!svg || !cap) return;

    const isLit = level > 0;
    const rot = -angle; // facing left
    cap.textContent = `눈꺼풀 틸트 ${angle > 0 ? "+" + angle : angle}°`;

    svg.innerHTML = `
      <defs>
        <radialGradient id="hudSph_${uid}" cx="42%" cy="48%" r="55%">
          <stop offset="0%" stop-color="${isLit ? "#FFFFFF" : "#F3F6FA"}"/>
          <stop offset="55%" stop-color="${isLit ? "#FFE680" : "#D4DCE8"}"/>
          <stop offset="100%" stop-color="${isLit ? "#D49B1A" : "#96A2B4"}"/>
        </radialGradient>
        <linearGradient id="hudBeam_${uid}" x1="100%" y1="50%" x2="0%" y2="50%">
          <stop offset="0%" stop-color="#FFF4AE" stop-opacity="${isLit ? 0.85 : 0}"/>
          <stop offset="100%" stop-color="#F6C945" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <!-- Outer white bezel housing (cutaway) -->
      <path d="M 64 18 C 78 18 88 29 88 43 C 88 57 78 68 64 68 L 64 61 C 74 61 81 53 81 43 C 81 33 74 25 64 25 Z" fill="#EAE2D6" stroke="#B6A592" stroke-width="1"/>
      <!-- Pivot axis dashed line -->
      <line x1="12" y1="43" x2="88" y2="43" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="2 2" stroke-width="1"/>
      <!-- Rotating Sphere + Eyelid Hood + Beam -->
      <g transform="rotate(${rot} 62 43)">
        <polygon points="62,33 62,53 4,66 4,20" fill="url(#hudBeam_${uid})"/>
        <!-- Spherical Frosted Eyeball -->
        <circle cx="62" cy="43" r="18" fill="url(#hudSph_${uid})" stroke="#8B735B" stroke-width="1"/>
        <!-- Internal LED Core -->
        <circle cx="52" cy="43" r="5.5" fill="${isLit ? "#FFFDF4" : "#E6ECF4"}" opacity="0.95"/>
        <!-- Articulated Upper & Lower Eyelid Shells wrapping sphere -->
        <path d="M 43 32 A 21 21 0 0 1 78 26 L 73 31 A 15 15 0 0 0 48 35 Z" fill="#6E4E3A" stroke="#D5B89E" stroke-width="0.9"/>
        <path d="M 43 54 A 21 21 0 0 0 78 60 L 73 55 A 15 15 0 0 1 48 51 Z" fill="#5B3F2E" stroke="#C8A98D" stroke-width="0.9"/>
        <!-- Pivot Pin -->
        <circle cx="62" cy="43" r="2.2" fill="#D7A134"/>
      </g>
    `;
  }

  // 1. Top Banner Rotation
  const bannerMessages = [
    { html: '카카오톡 채널 추가 시 즉시 사용 가능한 <strong>3,000원 웰컴 쿠폰</strong> 증정', brown: false },
    { html: 'BODAM 런칭 기념 — 보보 랜턴 블루투스 무선 스피커 구매 시 <strong>오가닉 코튼 파우치</strong> 무료 증정', brown: true }
  ];
  let bannerIdx = 0;
  setInterval(() => {
    bannerIdx = (bannerIdx + 1) % bannerMessages.length;
    const item = bannerMessages[bannerIdx];
    $("#topBannerText").innerHTML = item.html;
    $("#topBanner").classList.toggle("is-brown", item.brown);
  }, 4500);

  $("#topBannerText").addEventListener("click", () => {
    showToast("웰컴 쿠폰 코드 [BODAM3000]이 클립보드에 저장되었어요 (데모)");
  });

  // 2. Sticky Header & Mobile Menu
  window.addEventListener("scroll", () => {
    $("#siteHeader").classList.toggle("is-scrolled", window.scrollY > 8);
  });

  $("#mobileMenuBtn").addEventListener("click", () => {
    $("#mobileNav").hidden = !$("#mobileNav").hidden;
  });

  $$(".mobile-nav__link").forEach((a) => {
    a.addEventListener("click", () => {
      $("#mobileNav").hidden = true;
    });
  });

  $("#loginBtn").addEventListener("click", () => showToast("BODAM 스튜디오 데모 스토어입니다 :)"));
  $("#signupBtn").addEventListener("click", () => showToast("회원가입 시 3,000원 웰컴 적립금이 지급됩니다!"));

  // 3. Hero New Products Showcase Carousel
  let heroInitialized = false;
  let heroSlideEls = [];
  let heroDotEls = [];

  function getCircularDiff(idx, activeIdx, total) {
    let diff = (idx - activeIdx + total) % total;
    if (diff > total / 2) diff -= total;
    return diff;
  }

  function diffToPos(diff) {
    if (diff === 0) return "center";
    if (diff === -1) return "left";
    if (diff === 1) return "right";
    if (diff === -2) return "far-left";
    if (diff === 2) return "far-right";
    return diff < 0 ? "hidden-left" : "hidden-right";
  }

  function syncHeroOwlLight() {
    heroSlideEls.forEach((el, idx) => {
      const slide = HERO_SLIDES[idx];
      if (!slide.isOwl) return;
      el.classList.toggle("is-lit", state.heroLit);
      const layer = $(".owl-light-layer", el);
      if (layer) {
        layer.innerHTML = buildEyeLightSvg(slide.view, 0, state.heroLit, `hero_${idx}`);
      }
    });
  }

  function setSlideActivePart(slideEl, partId) {
    const visual = $(".hero-slide__visual", slideEl);
    if (!visual) return;
    visual.dataset.activePart = partId || "";
    $$("[data-callout-part]", visual).forEach((node) => {
      node.classList.toggle("is-active", Boolean(partId) && node.dataset.calloutPart === partId);
    });
  }

  function clearSlideActivePart(slideEl) {
    setSlideActivePart(slideEl, "");
  }

  function buildHeroCalloutsMarkup(callouts = []) {
    if (!callouts.length) return "";

    const svgLines = callouts
      .map((c) => {
        const endX = c.side === "left" ? -6 : 106;
        return `
          <g class="hero-callout-line-group" data-callout-part="${c.id}">
            <polyline class="hero-callout-line" pathLength="100" points="${c.ax},${c.ay} ${c.ex},${c.ey} ${endX},${c.ey}" />
            <circle class="hero-callout-ring" cx="${c.ax}" cy="${c.ay}" r="2.8" />
            <circle class="hero-callout-dot" cx="${c.ax}" cy="${c.ay}" r="1.25" />
          </g>
        `;
      })
      .join("");

    const zonesHtml = callouts
      .map(
        (c) => `
        <div
          class="hero-part-zone"
          data-part="${c.id}"
          style="left:${c.zone.l}%;top:${c.zone.t}%;width:${c.zone.w}%;height:${c.zone.h}%;"
          aria-hidden="true"
        ></div>
      `
      )
      .join("");

    const pinsHtml = callouts
      .map(
        (c) => `
        <span
          class="hero-part-pin"
          data-callout-part="${c.id}"
          style="left:${c.ax}%;top:${c.ay}%;"
          aria-hidden="true"
        ></span>
      `
      )
      .join("");

    const boxesHtml = callouts
      .map(
        (c) => `
        <div
          class="hero-callout-box hero-callout-box--${c.side}"
          data-callout-part="${c.id}"
          style="top:${c.ey}%;"
          role="tooltip"
        >
          <strong class="hero-callout-box__title">${c.title}</strong>
          <p class="hero-callout-box__text">${c.text}</p>
        </div>
      `
      )
      .join("");

    return `
      <div class="hero-hotspots-layer">
        <svg class="hero-callout-svg" viewBox="-48 0 196 100" aria-hidden="true">
          ${svgLines}
        </svg>
        ${zonesHtml}
        ${pinsHtml}
        ${boxesHtml}
      </div>
    `;
  }

  function updateHeroPositions(animate = true) {
    const total = HERO_SLIDES.length;

    heroSlideEls.forEach((el, idx) => {
      const prevDiff = el.dataset.diff !== undefined ? Number(el.dataset.diff) : null;
      const diff = getCircularDiff(idx, state.heroIndex, total);
      const nextPos = diffToPos(diff);
      const isCenter = diff === 0;
      const shouldSnap = !animate || (prevDiff !== null && Math.abs(diff - prevDiff) > 2);

      clearSlideActivePart(el);

      if (shouldSnap) {
        el.classList.add("is-no-transition");
        el.dataset.pos = nextPos;
        void el.offsetWidth;
        el.classList.remove("is-no-transition");
      } else {
        el.dataset.pos = nextPos;
      }

      el.dataset.diff = String(diff);
      el.setAttribute("aria-current", isCenter ? "true" : "false");

      const header = $(".hero-slide__header", el);
      if (header) {
        header.setAttribute("aria-hidden", isCenter ? "false" : "true");
      }
    });

    heroDotEls.forEach((dot, idx) => {
      const active = idx === state.heroIndex;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", active ? "true" : "false");
    });

    syncHeroOwlLight();
  }

  function stepHero(delta) {
    const total = HERO_SLIDES.length;
    state.heroIndex = (state.heroIndex + delta + total) % total;
    updateHeroPositions(true);
  }

  function goToHero(targetIdx) {
    const total = HERO_SLIDES.length;
    const normalized = ((targetIdx % total) + total) % total;
    if (normalized === state.heroIndex) return;
    state.heroIndex = normalized;
    updateHeroPositions(true);
  }

  function renderHero() {
    if (heroInitialized) {
      updateHeroPositions(true);
      return;
    }

    const track = $("#heroTrack");
    const dotsWrap = $("#heroDots");
    const shell = $("#heroStageShell");
    const prevBtn = $("#heroPrevBtn");
    const nextBtn = $("#heroNextBtn");
    if (!track || !dotsWrap) return;

    track.innerHTML = HERO_SLIDES.map((slide, idx) => {
      const cleanName = slide.title.replace(/&amp;/g, "&");
      return `
        <article class="hero-slide" data-slide="${idx}" data-product-id="${slide.productId}" role="group" aria-label="${cleanName}">
          <header class="hero-slide__header" aria-hidden="true">
            <h2 class="hero-slide__name">${slide.title}</h2>
            <p class="hero-slide__desc">${slide.sub}</p>
          </header>
          <div class="hero-slide__visual">
            <div class="hero-slide__shadow" aria-hidden="true"></div>
            <div class="owl-stage-box">
              <img src="${slide.img}" alt="${cleanName}" draggable="false" />
              ${slide.isOwl ? `<div class="owl-light-layer" aria-hidden="true"></div>` : ""}
            </div>
            ${buildHeroCalloutsMarkup(slide.callouts)}
          </div>
        </article>
      `;
    }).join("");

    dotsWrap.innerHTML = HERO_SLIDES.map((slide, idx) => {
      const cleanName = slide.title.replace(/&amp;/g, "&");
      return `<button type="button" class="hero-dot" data-index="${idx}" role="tab" aria-selected="false" aria-label="${cleanName} 보기"></button>`;
    }).join("");

    heroSlideEls = $$(".hero-slide", track);
    heroDotEls = $$(".hero-dot", dotsWrap);

    let suppressClick = false;

    heroSlideEls.forEach((el, idx) => {
      const visual = $(".hero-slide__visual", el);

      if (visual) {
        $$(".hero-part-zone", visual).forEach((zone) => {
          zone.addEventListener("mouseenter", () => {
            if (el.dataset.pos !== "center") return;
            setSlideActivePart(el, zone.dataset.part);
          });
        });

        visual.addEventListener("mouseleave", () => {
          clearSlideActivePart(el);
        });
      }

      el.addEventListener("click", () => {
        if (suppressClick) return;
        const pos = el.dataset.pos;
        if (pos === "center") {
          openProductModal(HERO_SLIDES[idx].productId);
        } else if (pos === "left") {
          stepHero(-1);
        } else if (pos === "right") {
          stepHero(1);
        }
      });
    });

    heroDotEls.forEach((dot, idx) => {
      dot.addEventListener("click", () => goToHero(idx));
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        stepHero(-1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        stepHero(1);
      });
    }

    if (shell) {
      shell.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepHero(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          stepHero(1);
        }
      });
    }

    // Touch / pointer swipe navigation
    let pointerStartX = null;
    let pointerStartY = null;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      pointerStartX = e.clientX;
      pointerStartY = e.clientY;
    });
    track.addEventListener("pointerup", (e) => {
      if (pointerStartX === null) return;
      const dx = e.clientX - pointerStartX;
      const dy = e.clientY - pointerStartY;
      pointerStartX = null;
      pointerStartY = null;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        suppressClick = true;
        stepHero(dx < 0 ? 1 : -1);
        setTimeout(() => {
          suppressClick = false;
        }, 120);
      }
    });
    track.addEventListener("pointercancel", () => {
      pointerStartX = null;
      pointerStartY = null;
    });

    heroInitialized = true;
    updateHeroPositions(false);
  }

  // 4. Category Strip Filtering & Scroll
  const FILTER_NAMES = {
    all: "전체 상품",
    owl: "보보 랜턴",
    tech: "스피커·충전독",
    fragrance: "디퓨저·향기",
    desk: "시계·수납·서재",
    living: "티웨어·리빙"
  };

  function syncSearchInputs() {
    const q = state.searchQuery;
    const modalInput = $("#searchInput");
    const gridInput = $("#gridSearchInput");
    const clearBtn = $("#gridSearchClearBtn");
    if (modalInput && modalInput.value !== q) modalInput.value = q;
    if (gridInput && gridInput.value !== q) gridInput.value = q;
    if (clearBtn) clearBtn.hidden = !q.trim();
  }

  function setFilter(filterKey, shouldScroll = false) {
    state.filter = filterKey;
    state.searchQuery = "";
    syncSearchInputs();
    $("#activeFilterLabel").textContent = FILTER_NAMES[filterKey] || "전체 상품";
    $$(".cat-item[data-filter]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.filter === filterKey);
    });
    renderProducts();
    if (shouldScroll) {
      $("#new-best").scrollIntoView({ behavior: "smooth" });
    }
  }

  $$(".cat-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.filter) {
        setFilter(btn.dataset.filter, true);
      } else if (btn.dataset.scroll) {
        $(btn.dataset.scroll).scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  $$("[data-filter-link]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      setFilter(link.dataset.filterLink, true);
    });
  });

  $("#viewAllBtn").addEventListener("click", () => setFilter("all"));

  // 5. Render Products
  function renderProducts() {
    const grid = $("#productGrid");
    const q = state.searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchCat = state.filter === "all" || p.category === state.filter;
      const matchSearch = !q || p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (list.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:48px 0;color:var(--text-muted);">검색된 상품이 없어요. 전체보기를 눌러보세요!</div>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (p) => `
      <article class="product-card" data-id="${p.id}">
        <div class="product-card__media ${p.cardImg ? "product-card__media--integrated" : p.tone}" data-open="${p.id}">
          <span class="product-pill ${p.badgeYellow ? "product-pill--yellow" : ""}">${p.badge}</span>
          <img src="${p.cardImg || p.img}" alt="${p.title}" />
        </div>
        <div class="product-card__body">
          <h3 class="product-card__title" data-open="${p.id}">${p.title}</h3>
          <div class="product-card__bottom">
            <div class="product-card__prices">
              ${p.discount > 0 ? `<span class="price-rate">${p.discount}%</span>` : ""}
              <strong class="price-sale">${formatWon(p.price)}</strong>
              ${p.discount > 0 ? `<span class="price-orig">${formatWon(p.origPrice)}</span>` : ""}
            </div>
            <button type="button" class="bag-btn" data-add="${p.id}" aria-label="${p.title} 장바구니 담기">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 7h12l1 13H5L6 7z"/>
                <path d="M9 7a3 3 0 0 1 6 0"/>
              </svg>
            </button>
          </div>
        </div>
      </article>
    `
      )
      .join("");

    $$("[data-open]", grid).forEach((el) => {
      el.addEventListener("click", () => openProductModal(el.dataset.open));
    });

    $$("[data-add]", grid).forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        addToCart(btn.dataset.add);
      });
    });
    if (typeof window.bodamRefreshReveals === "function") {
      window.bodamRefreshReveals();
    }
  }

  $$("[data-product-open]").forEach((banner) => {
    banner.addEventListener("click", () => openProductModal(banner.dataset.productOpen));
  });

  // 6. Interactive Eye-Light & Angle Simulator
  function formatAngleLabel(deg) {
    if (deg < -10) return `위쪽 ${deg}° (벽면·천장 간접등)`;
    if (deg <= 10) return `정면 ${deg > 0 ? "+" + deg : deg}° (직진 조명)`;
    if (deg <= 24) return `아래쪽 +${deg}° (무드·수면등)`;
    return `바닥 +${deg}° (집중 독서등)`;
  }

  function renderSimulatorInstance(root) {
    const uid = root.dataset.simRoot || "sim";
    const stage = $("[data-sim-stage]", root);
    const img = $("[data-sim-img]", root);
    const wash = $("[data-sim-wash]", root);
    const layer = $("[data-sim-layer]", root);
    const readout = $("[data-sim-angle-readout]", root);
    const slider = $("[data-sim-angle-slider]", root);
    const hudSvg = $("[data-sim-hud-svg]", root);
    const hudCap = $("[data-sim-hud-caption]", root);
    if (!stage || !img || !wash || !layer) return;

    const view = state.simView || "side";
    const angle = state.simAngle;
    const level = state.simLevel;
    const isLit = level > 0;

    stage.dataset.level = String(level);
    stage.dataset.view = view;
    if (!img.dataset.curView || img.dataset.curView !== view) {
      img.src = VIEW_IMAGES[view];
      img.dataset.curView = view;
    }
    if (readout) readout.textContent = formatAngleLabel(angle);
    if (slider) slider.value = String(angle);

    $$(".view-pill", root).forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.simView === view);
    });

    $$(".dim-btn", root).forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.level) === level);
    });

    $$(".preset-btn", root).forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.angle) === angle);
    });

    // Rebuild structural 3D spherical eyeball + eyelid SVG overlay only when view/angle/lit changes
    const poseKey = `${view}|${angle}|${isLit}`;
    if (root.dataset.lastPoseKey !== poseKey) {
      root.dataset.lastPoseKey = poseKey;
      layer.innerHTML = buildEyeLightSvg(view, angle, isLit, uid);
    }
    updateEyeMechHud(hudSvg, hudCap, angle, level, uid);

    // Room directional wash
    if (view === "side") {
      const washY = Math.max(12, Math.min(88, 52 + angle * 0.85));
      wash.style.background = `radial-gradient(circle at 14% ${washY}%, rgba(255, 232, 133, 0.55) 0%, rgba(246, 201, 69, 0.16) 42%, transparent 72%)`;
    } else if (view === "semi") {
      const washY = Math.max(16, Math.min(88, 55 + angle * 0.8));
      wash.style.background = `radial-gradient(circle at 64% ${washY}%, rgba(255, 232, 133, 0.48) 0%, rgba(246, 201, 69, 0.14) 44%, transparent 72%)`;
    } else if (view === "front") {
      const washY = Math.max(16, Math.min(88, 56 + angle * 0.8));
      wash.style.background = `radial-gradient(circle at 50% ${washY}%, rgba(255, 232, 133, 0.45) 0%, rgba(246, 201, 69, 0.14) 44%, transparent 72%)`;
    } else if (view === "back") {
      wash.style.background = `radial-gradient(circle at 50% 82%, rgba(255, 232, 133, 0.3) 0%, transparent 65%)`;
    } else {
      wash.style.background = "none";
    }
  }

  function updateSimulator() {
    $$("[data-sim-root]").forEach(renderSimulatorInstance);
  }

  window.syncBoboSimulators = updateSimulator;

  $$("[data-sim-root]").forEach((root) => {
    $$(".view-pill", root).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.simView = btn.dataset.simView || "side";
        updateSimulator();
      });
    });

    $$(".dim-btn", root).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.simLevel = Number(btn.dataset.level);
        updateSimulator();
      });
    });

    const slider = $("[data-sim-angle-slider]", root);
    if (slider) {
      slider.addEventListener("input", (e) => {
        state.simAngle = Number(e.target.value);
        if (state.simLevel === 0) state.simLevel = 2;
        updateSimulator();
      });
    }

    $$(".preset-btn", root).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.simAngle = Number(btn.dataset.angle);
        if (state.simLevel === 0) state.simLevel = 2;
        updateSimulator();
      });
    });
  });

  // 7. Quick-View Modal
  function openProductModal(id) {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;
    state.modalProduct = product;

    $("#modalBadge").textContent = product.badge;
    $("#modalTitle").textContent = product.title;
    $("#modalDesc").textContent = product.desc;
    $("#modalDiscount").textContent = product.discount > 0 ? `${product.discount}%` : "";
    $("#modalDiscount").style.display = product.discount > 0 ? "inline" : "none";
    $("#modalPrice").textContent = formatWon(product.price);
    $("#modalOrig").textContent = formatWon(product.origPrice);
    $("#modalOrig").style.display = product.discount > 0 ? "inline" : "none";
    $("#modalMainImg").src = product.img;
    $("#modalHighlights").innerHTML = product.highlights.map((h) => `<li>${h}</li>`).join("");

    const thumbs = $("#modalThumbs");
    if (product.owlViews) {
      thumbs.innerHTML = `
        <button type="button" class="thumb-btn is-active" data-src="./assets/owl-semi-side.png">반측면</button>
        <button type="button" class="thumb-btn" data-src="./assets/owl-front.png">정면</button>
        <button type="button" class="thumb-btn" data-src="./assets/owl-side.png">측면</button>
        <button type="button" class="thumb-btn" data-src="./assets/owl-back.png">후면</button>
        <button type="button" class="thumb-btn" data-src="./부엉이 샘플.png">3면</button>
      `;
      $$(".thumb-btn", thumbs).forEach((btn) => {
        btn.addEventListener("click", () => {
          $$(".thumb-btn", thumbs).forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          $("#modalMainImg").src = btn.dataset.src;
        });
      });
    } else {
      thumbs.innerHTML = `<span style="font-size:12px;color:var(--text-muted);">BODAM 오리지널 오브제 컬렉션</span>`;
    }

    const detailModalBtn = $("#modalDetailBtn");
    if (detailModalBtn) {
      if (product.detailUrl) {
        detailModalBtn.href = product.detailUrl;
        detailModalBtn.hidden = false;
      } else {
        detailModalBtn.hidden = true;
      }
    }

    const modal3dArBtn = $("#modal3dArBtn");
    if (modal3dArBtn) {
      modal3dArBtn.hidden = !product.arSupported;
    }

    $("#productModal").hidden = false;
  }

  $("#modalCloseBtn").addEventListener("click", () => {
    $("#productModal").hidden = true;
  });

  $("#productModal").addEventListener("click", (e) => {
    if (e.target === $("#productModal")) $("#productModal").hidden = true;
  });

  $("#modalAddCartBtn").addEventListener("click", () => {
    if (state.modalProduct) {
      addToCart(state.modalProduct.id);
      $("#productModal").hidden = true;
      openCart();
    }
  });

  // 8. Cart Drawer
  function addToCart(id) {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;
    const existing = state.cart.find((item) => item.id === id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ ...product, qty: 1 });
    }
    renderCart();
    showToast(`장바구니에 '${product.title}'을(를) 담았어요`);
  }

  function renderCart() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    $("#cartCount").textContent = totalCount;
    $("#cartTotalPrice").textContent = formatWon(totalPrice);

    const container = $("#cartItems");
    if (state.cart.length === 0) {
      container.innerHTML = `<div class="cart-empty">장바구니가 비어 있어요.<br />마음에 드는 보담 리빙 오브제를 담아보세요!</div>`;
      return;
    }

    container.innerHTML = state.cart
      .map(
        (item) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.title}" />
        <div>
          <div class="cart-item__name">${item.title}</div>
          <div class="cart-item__price">${formatWon(item.price)}</div>
        </div>
        <div class="cart-item__qty">
          <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="-1">-</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="1">+</button>
        </div>
      </div>
    `
      )
      .join("");

    $$("[data-qty-id]", container).forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = state.cart.find((i) => i.id === btn.dataset.qtyId);
        if (!target) return;
        target.qty += Number(btn.dataset.delta);
        if (target.qty <= 0) {
          state.cart = state.cart.filter((i) => i.id !== target.id);
        }
        renderCart();
      });
    });
  }

  function openCart() {
    $("#cartBackdrop").hidden = false;
    $("#cartDrawer").hidden = false;
  }

  function closeCart() {
    $("#cartBackdrop").hidden = true;
    $("#cartDrawer").hidden = true;
  }

  $("#cartOpenBtn").addEventListener("click", openCart);
  $("#cartCloseBtn").addEventListener("click", closeCart);
  $("#cartBackdrop").addEventListener("click", closeCart);
  $("#checkoutBtn").addEventListener("click", () => {
    if (state.cart.length === 0) {
      showToast("먼저 장바구니에 상품을 담아주세요!");
      return;
    }
    showToast("임시 시안 홈페이지이므로 실제 결제는 진행되지 않습니다 :)");
  });

  // 9. Search Modal
  $("#searchOpenBtn").addEventListener("click", () => {
    $("#searchModal").hidden = false;
    $("#searchInput").focus();
  });

  $$("[data-open-search]").forEach((btn) => {
    btn.addEventListener("click", () => {
      $("#mobileNav").hidden = true;
      $("#searchModal").hidden = false;
      $("#searchInput").focus();
    });
  });

  $$("[data-open-mypage]").forEach((btn) => {
    btn.addEventListener("click", () => {
      $("#mobileNav").hidden = true;
      showToast("마이페이지 · 로그인 후 적립금 3,000원 및 회원 혜택을 확인하실 수 있습니다 (데모)");
    });
  });

  $$("[data-open-orders]").forEach((btn) => {
    btn.addEventListener("click", () => {
      $("#mobileNav").hidden = true;
      if (state.cart.length > 0) {
        openCart();
      } else {
        showToast("주문 조회 · 현재 진행 중인 주문 내역이 없습니다 (데모)");
      }
    });
  });

  $("#searchCloseBtn").addEventListener("click", () => {
    $("#searchModal").hidden = true;
  });

  $("#searchModal").addEventListener("click", (e) => {
    if (e.target === $("#searchModal")) $("#searchModal").hidden = true;
  });

  function applyProductSearch(query) {
    state.filter = "all";
    state.searchQuery = query;
    syncSearchInputs();
    $$(".cat-item[data-filter]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.filter === "all");
    });
    $("#activeFilterLabel").textContent = query.trim() ? `검색: ${query.trim()}` : "전체 상품";
    renderProducts();
  }

  const gridSearchInput = $("#gridSearchInput");
  if (gridSearchInput) {
    gridSearchInput.addEventListener("input", (e) => {
      applyProductSearch(e.target.value);
    });
  }

  const gridSearchClearBtn = $("#gridSearchClearBtn");
  if (gridSearchClearBtn) {
    gridSearchClearBtn.addEventListener("click", () => {
      applyProductSearch("");
      if (gridSearchInput) gridSearchInput.focus();
    });
  }

  $("#searchInput").addEventListener("input", (e) => {
    applyProductSearch(e.target.value);
  });

  $$(".search-tag").forEach((tag) => {
    tag.addEventListener("click", () => {
      applyProductSearch(tag.dataset.query || "");
      $("#searchModal").hidden = true;
      $("#new-best").scrollIntoView({ behavior: "smooth" });
    });
  });

  // 10. Floating Dock
  $("#scrollTopBtn").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  $("#quickLightBtn").addEventListener("click", () => {
    state.heroLit = !state.heroLit;
    renderHero();
    $("#quickLightBtn small").textContent = state.heroLit ? "눈빛 OFF" : "눈빛 ON";
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  $("#quickChatBtn").addEventListener("click", () => {
    showToast("BODAM 스튜디오 고객센터 (평일 10:00~17:00) · hello@bodamstudio.kr");
  });

  // 11. 1st-Person AR Bedroom Placement & 360° Product Rotation (Bobo Lantern Exclusive)
  const AR_SPOTS = {
    table: { x: 56.5, y: 58.8, label: "원목 협탁 위", rotY: 315 },
    bed: { x: 31.5, y: 65.5, label: "침대 이불 위", rotY: 45 },
    bench: { x: 82.0, y: 66.2, label: "창가 벤치 위", rotY: 270 },
    floor: { x: 60.5, y: 84.5, label: "러그 · 원목 바닥", rotY: 0 }
  };

  const AR_CAM_WAYPOINTS = {
    door: { x: 0, y: 0, z: 18, label: "방 입구" },
    bed: { x: -66, y: 18, z: 64, label: "침대 앞" },
    table: { x: 18, y: 12, z: 72, label: "원목 협탁 앞" },
    bench: { x: 78, y: 20, z: 68, label: "창가 벤치 앞" }
  };

  function resolveRotationPose(degInput) {
    const deg = ((Math.round(degInput) % 360) + 360) % 360;
    let view = "front";
    let flipped = false;
    let delta = 0;
    let label = "정면";

    if (deg < 23 || deg >= 337) {
      view = "front";
      flipped = false;
      delta = deg >= 337 ? deg - 360 : deg;
      label = "정면";
    } else if (deg < 68) {
      view = "semi";
      flipped = false;
      delta = deg - 45;
      label = "우측 반측면";
    } else if (deg < 135) {
      view = "side";
      flipped = true;
      delta = deg - 90;
      label = "우측 측면";
    } else if (deg < 225) {
      view = "back";
      flipped = false;
      delta = deg - 180;
      label = "후면";
    } else if (deg < 292) {
      view = "side";
      flipped = false;
      delta = deg - 270;
      label = "좌측 측면";
    } else {
      view = "semi";
      flipped = true;
      delta = deg - 315;
      label = "좌측 반측면";
    }

    const tilt3d = Math.max(-16, Math.min(16, delta * 0.42));
    return { deg, view, flipped, tilt3d, label };
  }

  function getCameraTransform() {
    const { x, y, z, bob } = state.ar.cam;
    const zoom = 1.24 + (z / 100) * 0.94;
    const maxPan = ((zoom - 1) / (2 * zoom)) * 100;
    const txPct = -(x / 100) * maxPan;
    const tyPct = -(y / 100) * maxPan + bob;
    return { zoom, txPct, tyPct, maxPan };
  }

  function applyArCamera() {
    const world = $("#arCameraWorld");
    const stage = $("#arRoomStage");
    if (!world || !stage) return;
    const { zoom, txPct, tyPct } = getCameraTransform();
    world.style.transform = `scale(${zoom.toFixed(4)}) translate3d(${txPct.toFixed(3)}%, ${tyPct.toFixed(3)}%, 0)`;
    stage.classList.toggle("is-looking", state.ar.cam.looking);
  }

  function clientToWorldPct(clientX, clientY) {
    const stage = $("#arRoomStage");
    const rect = stage.getBoundingClientRect();
    const { zoom, txPct, tyPct } = getCameraTransform();
    const vx = (clientX - rect.left) / rect.width;
    const vy = (clientY - rect.top) / rect.height;
    const wx = (0.5 + (vx - 0.5) / zoom - txPct / 100) * 100;
    const wy = (0.5 + (vy - 0.5) / zoom - tyPct / 100) * 100;
    return { x: wx, y: wy };
  }

  function detectArZone(xPct, yPct) {
    if (xPct >= 47 && xPct <= 71.5 && yPct >= 51 && yPct <= 63) {
      return { id: "table", label: "원목 협탁 위" };
    }
    if (xPct >= 6 && xPct <= 48 && yPct >= 48 && yPct <= 76) {
      return { id: "bed", label: "침대 리넨 위" };
    }
    if (xPct >= 10 && xPct <= 48 && yPct >= 39 && yPct < 48) {
      return { id: "bed", label: "침대 헤드보드 위" };
    }
    if (xPct >= 74 && xPct <= 97 && yPct >= 57 && yPct <= 74) {
      return { id: "bench", label: "창가 우드 벤치 위" };
    }
    if (xPct >= 83 && xPct <= 96 && yPct >= 44 && yPct < 57) {
      return { id: "bench", label: "창턱 선반 위" };
    }
    if (yPct > 74) {
      return { id: "floor", label: "러그 · 원목 바닥" };
    }
    return { id: null, label: "침실 공간" };
  }

  function computeArScale() {
    const baseRatio = state.ar.scale / 100;
    if (!state.ar.autoPersp) return 0.9 * baseRatio;
    const t = Math.max(0, Math.min(1, (state.ar.y - 38) / 50));
    const depthScale = 0.72 + t * 0.44;
    return depthScale * baseRatio;
  }

  function updateArLightPool() {
    const pool = $("#arRoomLightPool");
    if (!pool) return;
    if (!state.ar.placed || state.ar.carrying || state.ar.level === 0) {
      pool.style.background = "none";
      return;
    }

    const { x, y, rotY, angle, level } = state.ar;
    const intensity = [0, 0.36, 0.62, 0.88][level] || 0.62;
    const rad = (rotY * Math.PI) / 180;
    // rotY: 0=front, 90=right(+x), 180=back, 270=left(-x)
    const xShift = Math.sin(rad) * 14;
    const forwardBias = Math.cos(rad); // +1 toward viewer, -1 toward back wall
    const yShift = 4 + angle * 0.36 * Math.max(0.25, (forwardBias + 1.2) / 2.2) - Math.max(0, -forwardBias) * 5;

    const beamX = Math.max(6, Math.min(94, x + xShift));
    const beamY = Math.max(10, Math.min(95, y - 5 + yShift));
    const haloY = Math.max(8, Math.min(94, y - 6));

    pool.style.background = `
      radial-gradient(ellipse 26% 18% at ${beamX.toFixed(1)}% ${beamY.toFixed(1)}%, rgba(255, 224, 130, ${(intensity * 0.78).toFixed(2)}) 0%, rgba(246, 196, 68, ${(intensity * 0.28).toFixed(2)}) 46%, transparent 78%),
      radial-gradient(circle at ${x.toFixed(1)}% ${haloY.toFixed(1)}%, rgba(255, 236, 168, ${(intensity * 0.45).toFixed(2)}) 0%, transparent 24%)
    `;
  }

  let lastSvgPoseKey = "";

  function renderArOwlVisual() {
    const arImg = $("#arOwlImg");
    const arLayer = $("#arOwlLightLayer");
    const arFlip = $("#arOwlFlip");
    const arSpin = $("#arOwlSpin3d");
    const stage = $("#arRoomStage");
    const handImg = $("#arCarryHandImg");
    if (!arImg || !arLayer || !arFlip || !arSpin || !stage) return;

    const pose = resolveRotationPose(state.ar.rotY);
    state.ar.view = pose.view;
    state.ar.flipped = pose.flipped;

    arImg.src = VIEW_IMAGES[pose.view];
    arFlip.classList.toggle("is-flipped", pose.flipped);
    arSpin.style.transform = `perspective(640px) rotateY(${pose.tilt3d.toFixed(1)}deg)`;

    if (handImg) {
      handImg.src = VIEW_IMAGES[pose.view];
      handImg.style.transform = pose.flipped ? "scaleX(-1)" : "none";
    }

    const rotReadout = $("#arRotReadout");
    const rotSlider = $("#arRotSlider");
    if (rotReadout) rotReadout.textContent = `${pose.deg}° · ${pose.label}`;
    if (rotSlider) rotSlider.value = String(pose.deg);
    $$("[data-ar-rot]").forEach((btn) => {
      const target = Number(btn.dataset.arRot);
      const diff = Math.abs(((pose.deg - target + 540) % 360) - 180);
      btn.classList.toggle("is-active", diff <= 12);
    });

    stage.dataset.time = state.ar.time;
    stage.dataset.level = String(state.ar.level);

    const isLit = state.ar.level > 0;
    const poseKey = `${pose.view}|${state.ar.angle}|${isLit}`;
    if (poseKey !== lastSvgPoseKey) {
      lastSvgPoseKey = poseKey;
      arLayer.innerHTML = buildEyeLightSvg(pose.view, state.ar.angle, isLit, "ar");
    }

    $("#arAngleReadout").textContent = `${state.ar.angle > 0 ? "아래쪽 +" + state.ar.angle : state.ar.angle < 0 ? "위쪽 " + state.ar.angle : "정면 0"}°`;
    $("#arAngleSlider").value = String(state.ar.angle);
    updateArLightPool();
  }

  function updateArPlacement(statusOverride) {
    const item = $("#arOwlItem");
    const stage = $("#arRoomStage");
    const carryHand = $("#arCarryHand");
    const carryTarget = $("#arCarryTarget");
    const carryBtn = $("#arCarryToggleBtn");
    const carryBtnLabel = $("#arCarryBtnLabel");
    if (!item || !stage) return;

    const showInRoom = state.ar.placed && !state.ar.carrying;
    item.classList.toggle("is-hidden", !showInRoom);
    item.classList.toggle("is-grabbed", state.ar.dragging);
    stage.classList.toggle("is-grabbing", state.ar.dragging);
    stage.classList.toggle("is-carrying", state.ar.carrying);
    document.body.classList.toggle("is-ar-grabbing", state.ar.dragging);

    if (carryHand) carryHand.hidden = !state.ar.carrying;
    if (carryBtn) carryBtn.classList.toggle("is-active", state.ar.carrying);
    if (carryBtnLabel) carryBtnLabel.textContent = state.ar.carrying ? "손에서 내려놓기 취소" : "손에 들고 걷기";

    const scale = computeArScale();
    item.style.setProperty("--ar-x", `${state.ar.x.toFixed(2)}%`);
    item.style.setProperty("--ar-y", `${state.ar.y.toFixed(2)}%`);
    item.style.setProperty("--ar-scale", scale.toFixed(3));

    if (carryTarget) {
      carryTarget.style.setProperty("--ct-x", `${state.ar.carryTargetX.toFixed(2)}%`);
      carryTarget.style.setProperty("--ct-y", `${state.ar.carryTargetY.toFixed(2)}%`);
    }

    const activeX = state.ar.carrying ? state.ar.carryTargetX : state.ar.x;
    const activeY = state.ar.carrying ? state.ar.carryTargetY : state.ar.y;
    const zone = detectArZone(activeX, activeY);

    $$(".ar-zone").forEach((el) => {
      el.classList.toggle("is-hovered", (state.ar.dragging || state.ar.carrying) && el.dataset.zone === zone.id);
    });
    $$(".ar-spot-btn").forEach((btn) => {
      btn.classList.toggle("is-active", showInRoom && btn.dataset.spot === zone.id);
    });

    const badge = $("#arGrabBadge");
    const statusIcon = $("#arStatusIcon");
    const statusText = $("#arStatusText");
    const trayHint = $("#arTrayHint");
    const toggleBtn = $("#arToggleTrayBtn");

    if (state.ar.carrying) {
      statusIcon.textContent = "✋";
      statusText.textContent = `1인칭 들고 이동 중 → ${zone.label} (클릭하면 내려놓습니다)`;
      trayHint.textContent = "침실 원하는 곳을 클릭하면 내려놓습니다";
      toggleBtn.textContent = "치우기";
    } else if (!state.ar.placed) {
      statusIcon.textContent = "📦";
      statusText.textContent = "트레이 보관 중 · 아래 제품을 클릭해 침실로 끌어오세요";
      trayHint.textContent = "클릭한 채 침실로 끌어와 마우스를 떼면 놓입니다";
      toggleBtn.textContent = "방에 꺼내기";
    } else if (state.ar.dragging) {
      badge.textContent = "놓으려면 클릭 떼기";
      statusIcon.textContent = "✊";
      statusText.textContent = `집는 중 (${zone.label}) · 마우스 클릭을 떼면 내려놓습니다`;
      trayHint.textContent = "원하는 가구 위에서 마우스를 떼세요";
      toggleBtn.textContent = "치우기";
    } else {
      badge.textContent = "클릭해서 잡기";
      statusIcon.textContent = "🚶";
      statusText.textContent = statusOverride || `${zone.label} · 빈 공간 드래그=시선 이동 · 제품 클릭=잡기/놓기`;
      trayHint.textContent = `현재 위치: ${zone.label} · 360° 회전 및 이동 가능`;
      toggleBtn.textContent = "치우기";
    }

    updateArLightPool();
  }

  function startArGrab(clientX, clientY, fromTray = false) {
    const stage = $("#arRoomStage");
    if (!stage) return;
    const rect = stage.getBoundingClientRect();

    let offsetWorldX = 0;
    let offsetWorldY = 0;
    let movedInRoom = false;
    let lastClientX = clientX;
    let lastClientY = clientY;
    let edgePanRaf = 0;

    state.ar.carrying = false;
    if (!fromTray && state.ar.placed) {
      const pWorld = clientToWorldPct(clientX, clientY);
      offsetWorldX = state.ar.x - pWorld.x;
      offsetWorldY = state.ar.y - pWorld.y;
    } else {
      state.ar.placed = true;
    }

    state.ar.dragging = true;
    if (!fromTray) {
      updateArPlacement();
    } else {
      const inStage = clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom;
      if (inStage) {
        const pWorld = clientToWorldPct(clientX, clientY);
        state.ar.x = Math.max(6, Math.min(94, pWorld.x));
        state.ar.y = Math.max(28, Math.min(95, pWorld.y));
        movedInRoom = true;
      }
      updateArPlacement();
    }

    // Smooth edge auto-pan so user can carry the product across the whole 1st-person room
    const stepEdgePan = () => {
      if (!state.ar.dragging) return;
      const r = stage.getBoundingClientRect();
      const nx = (lastClientX - r.left) / r.width;
      const ny = (lastClientY - r.top) / r.height;
      let panDx = 0;
      let panDy = 0;
      if (nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1) {
        if (nx < 0.12) panDx = -2.2;
        else if (nx > 0.88) panDx = 2.2;
        if (ny < 0.14) panDy = -1.8;
        else if (ny > 0.86) panDy = 1.8;
      }
      if (panDx !== 0 || panDy !== 0) {
        state.ar.cam.x = Math.max(-100, Math.min(100, state.ar.cam.x + panDx));
        state.ar.cam.y = Math.max(-100, Math.min(100, state.ar.cam.y + panDy));
        applyArCamera();
        const pw = clientToWorldPct(lastClientX, lastClientY);
        state.ar.x = Math.max(6, Math.min(94, pw.x + offsetWorldX));
        state.ar.y = Math.max(28, Math.min(95, pw.y + offsetWorldY));
        updateArPlacement();
      }
      edgePanRaf = requestAnimationFrame(stepEdgePan);
    };
    edgePanRaf = requestAnimationFrame(stepEdgePan);

    const onMove = (ev) => {
      lastClientX = ev.clientX;
      lastClientY = ev.clientY;
      const r = stage.getBoundingClientRect();
      if (ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom) {
        movedInRoom = true;
      }
      const pw = clientToWorldPct(ev.clientX, ev.clientY);
      state.ar.x = Math.max(6, Math.min(94, pw.x + offsetWorldX));
      state.ar.y = Math.max(28, Math.min(95, pw.y + offsetWorldY));
      updateArPlacement();
    };

    const onUp = () => {
      cancelAnimationFrame(edgePanRaf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      state.ar.dragging = false;

      if (fromTray && !movedInRoom) {
        const spot = AR_SPOTS.table;
        state.ar.x = spot.x;
        state.ar.y = spot.y;
        state.ar.rotY = spot.rotY;
        renderArOwlVisual();
      }

      const item = $("#arOwlItem");
      if (item) {
        item.classList.remove("is-dropping");
        void item.offsetWidth;
        item.classList.add("is-dropping");
      }

      const zone = detectArZone(state.ar.x, state.ar.y);
      updateArPlacement(`${zone.label}에 놓았습니다 · 다시 클릭해 옮길 수 있어요`);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  }

  function initArBedroom() {
    const stage = $("#arRoomStage");
    const owlItem = $("#arOwlItem");
    const trayCard = $("#arTrayGrabCard");
    const toggleBtn = $("#arToggleTrayBtn");
    if (!stage || !owlItem || !trayCard || !toggleBtn) return;

    owlItem.addEventListener("dragstart", (e) => e.preventDefault());

    // Grab product directly in 1st-person room
    owlItem.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.stopPropagation();
      e.preventDefault();
      stage.focus({ preventScroll: true });
      startArGrab(e.clientX, e.clientY, false);
    });

    // Grab product from tray and drop into room
    trayCard.addEventListener("pointerdown", (e) => {
      if (e.target === toggleBtn || toggleBtn.contains(e.target)) return;
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.preventDefault();
      startArGrab(e.clientX, e.clientY, true);
    });

    // Empty room drag = 1st-person head look / pan, or click = place carried product
    stage.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".ar-fp-nav, .ar-fp-actions, .ar-time-bar, .ar-owl-item")) return;
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.preventDefault();
      stage.focus({ preventScroll: true });

      const startClientX = e.clientX;
      const startClientY = e.clientY;
      const startCamX = state.ar.cam.x;
      const startCamY = state.ar.cam.y;
      let moved = false;

      const onLookMove = (ev) => {
        const dx = ev.clientX - startClientX;
        const dy = ev.clientY - startClientY;
        if (Math.hypot(dx, dy) > 4) {
          moved = true;
          state.ar.cam.looking = true;
        }
        if (moved) {
          const rect = stage.getBoundingClientRect();
          const sens = 220;
          state.ar.cam.x = Math.max(-100, Math.min(100, startCamX - (dx / rect.width) * sens));
          state.ar.cam.y = Math.max(-100, Math.min(100, startCamY - (dy / rect.height) * sens));
          $$(".ar-wp-btn").forEach((b) => b.classList.remove("is-active"));
          applyArCamera();
        }
      };

      const onLookUp = (ev) => {
        window.removeEventListener("pointermove", onLookMove);
        window.removeEventListener("pointerup", onLookUp);
        window.removeEventListener("pointercancel", onLookUp);
        state.ar.cam.looking = false;
        applyArCamera();

        // In Carry-in-Hand mode, a clean click drops the product right at that spot
        if (!moved && state.ar.carrying) {
          const pw = clientToWorldPct(ev.clientX, ev.clientY);
          state.ar.placed = true;
          state.ar.carrying = false;
          state.ar.x = Math.max(6, Math.min(94, pw.x));
          state.ar.y = Math.max(28, Math.min(95, pw.y));
          owlItem.classList.remove("is-dropping");
          void owlItem.offsetWidth;
          owlItem.classList.add("is-dropping");
          const zone = detectArZone(state.ar.x, state.ar.y);
          updateArPlacement(`${zone.label}에 내려놓았습니다`);
        }
      };

      window.addEventListener("pointermove", onLookMove);
      window.addEventListener("pointerup", onLookUp);
      window.addEventListener("pointercancel", onLookUp);
    });

    // Update Carry-in-Hand landing reticle smoothly on mouse move inside room
    stage.addEventListener("pointermove", (e) => {
      if (!state.ar.carrying) return;
      const pw = clientToWorldPct(e.clientX, e.clientY);
      state.ar.carryTargetX = Math.max(6, Math.min(94, pw.x));
      state.ar.carryTargetY = Math.max(28, Math.min(95, pw.y));
      updateArPlacement();
    });

    // Carry-in-Hand toggle button
    $("#arCarryToggleBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      state.ar.carrying = !state.ar.carrying;
      if (state.ar.carrying) {
        const r = stage.getBoundingClientRect();
        const centerWorld = clientToWorldPct(r.left + r.width * 0.5, r.top + r.height * 0.56);
        state.ar.carryTargetX = Math.max(6, Math.min(94, centerWorld.x));
        state.ar.carryTargetY = Math.max(28, Math.min(95, centerWorld.y));
      }
      updateArPlacement();
    });

    // 1st-Person Walking Loop (WASD / Arrow keys / D-Pad hold buttons)
    const activeWalkDirs = new Set();
    let walkRaf = 0;

    const tickWalk = () => {
      if (activeWalkDirs.size === 0) {
        state.ar.cam.bob = 0;
        applyArCamera();
        walkRaf = 0;
        return;
      }
      const speedXY = 1.9;
      const speedZ = 1.65;
      if (activeWalkDirs.has("forward")) state.ar.cam.z = Math.min(100, state.ar.cam.z + speedZ);
      if (activeWalkDirs.has("back")) state.ar.cam.z = Math.max(0, state.ar.cam.z - speedZ);
      if (activeWalkDirs.has("left")) state.ar.cam.x = Math.max(-100, state.ar.cam.x - speedXY);
      if (activeWalkDirs.has("right")) state.ar.cam.x = Math.min(100, state.ar.cam.x + speedXY);

      state.ar.cam.walkPhase += 0.24;
      state.ar.cam.bob = Math.sin(state.ar.cam.walkPhase) * 0.45;
      $$(".ar-wp-btn").forEach((b) => b.classList.remove("is-active"));
      applyArCamera();

      if (state.ar.carrying) {
        const r = stage.getBoundingClientRect();
        const cw = clientToWorldPct(r.left + r.width * 0.5, r.top + r.height * 0.56);
        state.ar.carryTargetX = Math.max(6, Math.min(94, cw.x));
        state.ar.carryTargetY = Math.max(28, Math.min(95, cw.y));
        updateArPlacement();
      }
      walkRaf = requestAnimationFrame(tickWalk);
    };

    const startWalkDir = (dir) => {
      activeWalkDirs.add(dir);
      if (!walkRaf) walkRaf = requestAnimationFrame(tickWalk);
    };

    const stopWalkDir = (dir) => {
      activeWalkDirs.delete(dir);
    };

    $$("[data-move]").forEach((btn) => {
      const dir = btn.dataset.move;
      btn.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        e.preventDefault();
        startWalkDir(dir);
      });
      ["pointerup", "pointerleave", "pointercancel"].forEach((evt) => {
        btn.addEventListener(evt, () => stopWalkDir(dir));
      });
    });

    $("#arCamResetBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      const wp = AR_CAM_WAYPOINTS.door;
      state.ar.cam.x = wp.x;
      state.ar.cam.y = wp.y;
      state.ar.cam.z = wp.z;
      state.ar.cam.bob = 0;
      $$(".ar-wp-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.cam === "door"));
      applyArCamera();
    });

    $$("[data-cam]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const wp = AR_CAM_WAYPOINTS[btn.dataset.cam];
        if (!wp) return;
        state.ar.cam.x = wp.x;
        state.ar.cam.y = wp.y;
        state.ar.cam.z = wp.z;
        state.ar.cam.bob = 0;
        $$(".ar-wp-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        applyArCamera();
        updateArPlacement(`1인칭 시점 이동: ${wp.label} · 제품을 옮기거나 360° 회전해보세요`);
      });
    });

    // Keyboard shortcuts: WASD / Arrows = walk, Q/E = 360° rotate
    const keyToDir = {
      w: "forward", W: "forward", ArrowUp: "forward",
      s: "back", S: "back", ArrowDown: "back",
      a: "left", A: "left", ArrowLeft: "left",
      d: "right", D: "right", ArrowRight: "right"
    };

    window.addEventListener("keydown", (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const arSec = $("#ar-experience");
      if (!arSec) return;
      const rect = arSec.getBoundingClientRect();
      const arVisible = rect.top < window.innerHeight && rect.bottom > 0;
      if (!arVisible && document.activeElement !== stage) return;

      if (keyToDir[e.key]) {
        if (e.key.startsWith("Arrow")) e.preventDefault();
        startWalkDir(keyToDir[e.key]);
      } else if (e.key === "q" || e.key === "Q") {
        state.ar.autoSpin = false;
        $("#arAutoSpinBtn")?.classList.remove("is-active");
        state.ar.rotY = (state.ar.rotY - 12 + 360) % 360;
        renderArOwlVisual();
      } else if (e.key === "e" || e.key === "E") {
        state.ar.autoSpin = false;
        $("#arAutoSpinBtn")?.classList.remove("is-active");
        state.ar.rotY = (state.ar.rotY + 12) % 360;
        renderArOwlVisual();
      }
    });

    window.addEventListener("keyup", (e) => {
      if (keyToDir[e.key]) stopWalkDir(keyToDir[e.key]);
    });

    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      state.ar.carrying = false;
      state.ar.placed = !state.ar.placed;
      updateArPlacement(state.ar.placed ? "원목 협탁 위에 보보 랜턴 블루투스 무선 스피커를 꺼냈어요" : undefined);
    });

    $$("[data-ar-time]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        $$("[data-ar-time]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        state.ar.time = btn.dataset.arTime;
        renderArOwlVisual();
      });
    });

    $$("[data-spot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const spot = AR_SPOTS[btn.dataset.spot];
        if (!spot) return;
        state.ar.carrying = false;
        state.ar.placed = true;
        state.ar.x = spot.x;
        state.ar.y = spot.y;
        state.ar.rotY = spot.rotY;
        renderArOwlVisual();
        owlItem.classList.remove("is-dropping");
        void owlItem.offsetWidth;
        owlItem.classList.add("is-dropping");
        updateArPlacement(`${spot.label}에 놓았습니다`);
      });
    });

    // 360-Degree Rotation Controls
    let spinRaf = 0;
    const stopAutoSpin = () => {
      state.ar.autoSpin = false;
      $("#arAutoSpinBtn")?.classList.remove("is-active");
      if (spinRaf) {
        cancelAnimationFrame(spinRaf);
        spinRaf = 0;
      }
    };

    const tickAutoSpin = () => {
      if (!state.ar.autoSpin) return;
      state.ar.rotY = (state.ar.rotY + 1.2) % 360;
      renderArOwlVisual();
      spinRaf = requestAnimationFrame(tickAutoSpin);
    };

    $("#arRotSlider").addEventListener("input", (e) => {
      stopAutoSpin();
      state.ar.rotY = Number(e.target.value);
      renderArOwlVisual();
    });

    $("#arSpinLeftBtn").addEventListener("click", () => {
      stopAutoSpin();
      state.ar.rotY = (state.ar.rotY - 45 + 360) % 360;
      renderArOwlVisual();
    });

    $("#arSpinRightBtn").addEventListener("click", () => {
      stopAutoSpin();
      state.ar.rotY = (state.ar.rotY + 45) % 360;
      renderArOwlVisual();
    });

    $$("[data-ar-rot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopAutoSpin();
        state.ar.rotY = Number(btn.dataset.arRot);
        renderArOwlVisual();
      });
    });

    $("#arAutoSpinBtn").addEventListener("click", () => {
      state.ar.autoSpin = !state.ar.autoSpin;
      $("#arAutoSpinBtn").classList.toggle("is-active", state.ar.autoSpin);
      if (state.ar.autoSpin) {
        spinRaf = requestAnimationFrame(tickAutoSpin);
      } else {
        stopAutoSpin();
      }
    });

    $("#arAngleSlider").addEventListener("input", (e) => {
      state.ar.angle = Number(e.target.value);
      if (state.ar.level === 0) {
        state.ar.level = 2;
        $$("[data-ar-level]").forEach((b) => b.classList.toggle("is-active", Number(b.dataset.arLevel) === 2));
      }
      renderArOwlVisual();
    });

    $$("[data-ar-level]").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("[data-ar-level]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        state.ar.level = Number(btn.dataset.arLevel);
        renderArOwlVisual();
      });
    });

    $("#arAutoPersp").addEventListener("change", (e) => {
      state.ar.autoPersp = e.target.checked;
      updateArPlacement();
    });

    $("#arScaleSlider").addEventListener("input", (e) => {
      state.ar.scale = Number(e.target.value);
      updateArPlacement();
    });

    applyArCamera();
    renderArOwlVisual();
    updateArPlacement();
  }

  // Scroll-Reveal Upward Layer Animations
  let revealObserver = null;
  function initScrollReveals() {
    const staticTargets = [
      ...$$("#new-products .hero-carousel-wrap"),
      ...$$(".category-strip .cat-item"),
      ...$$("#special-gift .section-head"),
      ...$$("#special-gift .gift-banner"),
      ...$$("#new-best .section-head"),
      ...$$("#editorial-lines .editorial-pane"),
      ...$$(".site-footer .site-footer__inner")
    ];

    staticTargets.forEach((el, idx) => {
      el.classList.add("reveal-up");
      if (el.classList.contains("cat-item")) {
        el.style.setProperty("--reveal-delay", `${(idx % 5) * 60}ms`);
      } else if (el.classList.contains("gift-banner") || el.classList.contains("editorial-pane")) {
        el.style.setProperty("--reveal-delay", `${(idx % 2) * 110}ms`);
      }
    });

    if (!("IntersectionObserver" in window)) {
      $$(".reveal-up").forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -28px 0px" }
    );

    $$(".reveal-up").forEach((el) => revealObserver.observe(el));
  }

  window.bodamRefreshReveals = () => {
    const cards = $$("#productGrid .product-card");
    cards.forEach((card, idx) => {
      card.classList.add("reveal-up");
      card.style.setProperty("--reveal-delay", `${(idx % 4) * 75}ms`);
      if (revealObserver) {
        revealObserver.observe(card);
      } else {
        card.classList.add("is-revealed");
      }
    });
  };

  // Init
  initScrollReveals();
  renderHero();
  renderProducts();
  renderCart();
  updateSimulator();
})();
