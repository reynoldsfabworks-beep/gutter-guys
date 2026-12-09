import type { Translation } from "@/content/i18n";

/**
 * The rest of each job's words on the Korean booking form, besides its name
 * and blurb (offers.ts), keyed like config/offers.ts. Prices and times
 * always come from config/offers.ts; {amount} in a hint is filled in from
 * the English hint. Jobs kept off the lists (`quiet`) are booked on the
 * English form.
 *
 * Draft translation, Dec 9, 2026. Not yet read by a Korean speaker; see
 * docs/TRANSLATIONS.md.
 */
const sameVisitCans = {
  label: "같은 방문 때 쓰레기통 세척",
  hint: "따로 하면 쓰레기통당 {amount}입니다.",
  unit: "쓰레기통",
  units: "쓰레기통",
};
const windows = { label: "창문", unit: "창문", units: "창문" };
const windowExtras = {
  screens: {
    label: "방충망 세척",
    unit: "방충망",
    units: "방충망",
  },
  "upper-story": {
    label: "2층 이상 창문",
    hint: "높은 곳의 바깥 유리는 더 큰 사다리가 필요합니다.",
    unit: "창문",
    units: "창문",
  },
  skylights: {
    label: "천창",
    unit: "천창",
    units: "천창",
  },
};
const windowPlans = {
  "twice-a-year": "1년에 두 번",
  "every-3-months": "3개월마다",
};
const driveway = {
  label: "진입로 크기",
  options: {
    "one-car": "차 한 대 너비 (약 300제곱피트)",
    "two-car": "차 두 대 너비 (약 600제곱피트)",
    "three-car": "차 세 대 너비 또는 매우 긴 진입로 (약 900제곱피트)",
  },
};
const roofline = {
  label: "지붕 가장자리 길이",
  unit: "피트",
  units: "피트",
  hint: "조명을 걸 지붕 가장자리를 재시거나, 그 아래 땅에서 걸음 수를 세어 보세요.",
};
const gatesAndPets =
  "작업하는 동안 옆문은 열어 두시고 반려동물은 집 안에 있게 해 주세요.";

export const bookingOffers: Translation["bookingOffers"] = {
  "gutter-cleaning": {
    includes:
      "모든 빗물받이를 손으로 청소하고, 낙수관을 확인하며, 쓰레기는 봉투에 담아 가져가고, 끝나면 사진을 보내 드립니다.",
    prep: gatesAndPets,
    extras: {
      "downspout-flushing": {
        label: "낙수관 물 세척",
        hint: "대부분의 집에는 4~6개가 있습니다.",
        unit: "낙수관",
        units: "낙수관",
      },
      "roof-edge-debris-removal": {
        label: "지붕 가장자리 청소",
        hint: "지붕 가장자리와 골짜기의 낙엽과 솔잎을 치웁니다.",
      },
      "dryer-vent-same-visit": {
        label: "같은 방문 때 건조기 배기관 청소",
        hint: "따로 예약하는 것보다 {amount} 저렴합니다.",
      },
      "windows-outside-same-visit": {
        label: "같은 방문 때 창문 바깥쪽 청소",
        hint: "따로 하면 창문당 {amount}입니다. 창틀 하나를 한 번씩 세세요.",
        unit: "창문",
        units: "창문",
      },
      "downspout-extensions": {
        label: "낙수관 연장관과 받침",
        hint: "낙수관마다 연장관과 받침을 답니다. 부품 포함.",
        unit: "낙수관",
        units: "낙수관",
      },
    },
    plans: { "twice-a-year": "1년에 두 번, 봄과 가을" },
    bundle: "우기 대비 패키지",
  },
  "window-cleaning": {
    includes:
      "유리 안팎을 닦고, 창틀과 창턱을 닦으며, 끝나면 사진을 보내 드립니다.",
    prep: "창턱을 비우시고, 깨지기 쉬운 물건은 창문에서 치워 주시며, 반려동물은 다른 방에 있게 해 주세요. 집에 안 계시나요? 들어가는 방법만 알려 주세요.",
    measure: windows,
    extras: {
      ...windowExtras,
      tracks: {
        label: "창문 레일 청소",
        hint: "흙과 죽은 벌레를 진공으로 빨아들이고 레일을 닦습니다.",
        unit: "레일",
        units: "레일",
      },
    },
    plans: windowPlans,
  },
  "window-cleaning-outside": {
    includes:
      "바깥 유리를 닦고, 창틀과 창턱을 닦으며, 끝나면 사진을 보내 드립니다.",
    prep: "작업하는 동안 옆문은 열어 두시고, 창문에 물이 튀는 스프링클러는 꺼 주시며, 반려동물은 집 안에 있게 해 주세요.",
    measure: windows,
    extras: windowExtras,
    plans: windowPlans,
  },
  "dryer-vent-cleaning": {
    includes:
      "건조기 뒤부터 바깥 벽까지 배기관의 보풀을 없애고, 바깥 덮개를 청소하며, 눌리거나 빠진 곳이 없는지 확인합니다.",
    prep: "건조기와 바깥 배출구에 접근할 수 있게 해 주시고, 건조기는 비워 두세요. 집에 안 계시나요? 들어가는 방법만 알려 주세요.",
    measure: {
      label: "건조기 배기관",
      unit: "배기관",
      units: "배기관",
    },
    extras: { "roof-exit": { label: "배기관이 지붕으로 나갑니다" } },
    plans: { yearly: "1년에 한 번" },
  },
  "house-soft-wash": {
    includes:
      "바깥 벽, 처마, 테두리를 모두 저압으로 세척하고, 식물은 전후로 물로 헹굽니다.",
    prep: "창문과 문을 닫으시고, 벽에서 물건을 치우시며, 스프링클러를 꺼 주세요.",
    extras: {
      "gutter-faces": { label: "빗물받이 바깥면 세척" },
      "trash-cans-same-visit": sameVisitCans,
    },
  },
  "fence-soft-wash": {
    includes:
      "비바람에 생긴 회색 때와 초록 이끼를 저압으로 씻어 내고, 식물은 전후로 물로 헹굽니다.",
    prep: "울타리에서 물건을 치우시고, 옆문은 열어 두시며, 스프링클러를 꺼 주세요.",
    measure: { label: "울타리 길이", unit: "피트", units: "피트" },
    extras: {
      "both-sides": { label: "양쪽 면 세척" },
      "trash-cans-same-visit": sameVisitCans,
    },
  },
  "solar-panel-cleaning": {
    includes:
      "패널마다 부드러운 솔과 물로 닦으며 고압 세척기는 절대 쓰지 않고, 끝나면 사진을 보내 드립니다.",
    prep: gatesAndPets,
    measure: { label: "태양광 패널", unit: "패널", units: "패널" },
    extras: {
      "second-story": {
        label: "패널이 2층 지붕에 있습니다",
      },
    },
    plans: { "twice-a-year": "1년에 두 번" },
  },
  "driveway-cleaning": {
    includes:
      "콘크리트를 고압으로 세척하고 헹구며, 갈라진 틈과 이음새의 흙도 빼냅니다.",
    prep: "세척할 곳에서 차와 다른 물건을 모두 치워 주세요.",
    measure: driveway,
    extras: {
      walkway: { label: "현관 보도와 계단" },
      patio: {
        label: "뒤쪽 파티오나 콘크리트 바닥, 약 300제곱피트까지",
      },
      "oil-stains": {
        label: "기름 얼룩 처리",
        hint: "대부분의 얼룩은 훨씬 옅어지지만, 아주 오래된 얼룩은 다 지워지지 않을 수 있습니다.",
        unit: "얼룩",
        units: "얼룩",
      },
      "trash-cans-same-visit": sameVisitCans,
    },
  },
  "asphalt-sealcoating": {
    includes:
      "진입로를 쓸고 불어 낸 뒤 아스팔트 실코팅을 한 겹 바르며, 가장자리는 손으로 마무리합니다.",
    prep: "작업 전날 저녁부터 작업 후 48시간까지 진입로에 차를 대지 마시고, 진입로에 물이 닿는 스프링클러는 꺼 주세요.",
    measure: driveway,
    extras: {
      "oil-primer": {
        label: "기름 얼룩용 프라이머",
        hint: "이것 없이는 코팅이 기름 얼룩에 붙지 않습니다.",
      },
      "crack-filling": {
        label: "코팅 전 균열 메우기",
        hint: "폭 반 인치까지의 균열, 합계 약 25피트.",
      },
    },
  },
  "concrete-sealing": {
    includes:
      "기름과 물이 스며들지 않도록 투명한 콘크리트 코팅을 한 겹 바릅니다.",
    prep: "콘크리트가 깨끗하고 말라 있어야 합니다: 적어도 하루 전에 진입로 청소를 예약하세요. 작업 후 24시간 동안 진입로에 차를 대지 마세요.",
    measure: driveway,
  },
  "dumpster-area-cleaning": {
    includes: "구역의 바닥, 벽, 문을 고압으로 세척하고 얼룩을 처리합니다.",
    prep: "쓰레기 수거 트럭이 다녀간 바로 다음 날로 예약하시고, 구역이 잠겨 있다면 들어가는 방법을 알려 주세요.",
    measure: {
      label: "구역 크기",
      options: {
        "one-or-two": "대형 쓰레기통 1~2개",
        "three-or-four": "대형 쓰레기통 3~4개",
      },
    },
    extras: {
      "wash-out": {
        label: "대형 쓰레기통 안팎 세척",
        hint: "수거 트럭이 다녀간 직후, 통이 비었을 때 합니다.",
        unit: "대형 쓰레기통",
        units: "대형 쓰레기통",
      },
      "heavy-grease": {
        label: "식당 뒤처럼 기름때가 많은 곳",
        hint: "세척 전에 바닥에 기름때 제거제를 한 번 더 씁니다.",
      },
    },
    plans: { "every-4-weeks": "4주마다" },
  },
  "lawn-mowing": {
    includes:
      "잔디를 깎고, 가장자리를 다듬으며, 깎은 풀은 보도와 진입로에서 불어 냅니다.",
    prep: "옆문은 열어 두시고, 잔디밭의 장난감, 호스, 반려견 배설물은 치워 주세요.",
    measure: {
      label: "잔디밭 크기",
      options: {
        small: "작음 (약 2,500제곱피트까지)",
        medium: "보통 (약 2,500~5,000제곱피트)",
        large: "큼 (약 5,000~8,000제곱피트)",
      },
    },
    plans: {
      weekly: "매주",
      "every-2-weeks": "2주마다",
    },
  },
  "yard-work": {
    includes:
      "예약한 시간 동안 원하시는 일을 합니다: 낙엽, 잡초, 가지치기, 불어 내기, 정리.",
    prep: "옆문은 열어 두세요. 좋아하시는 식물처럼 건드리면 안 되는 것을 알려 주세요.",
    measure: { label: "작업 시간" },
    extras: {
      mulch: {
        label: "나무껍질 멀치 배달 및 깔기",
        hint: "1입방야드로 약 100제곱피트를 3인치 두께로 덮습니다.",
        unit: "입방야드",
        units: "입방야드",
      },
      "haul-away": {
        label: "정원 쓰레기 가져가기",
        hint: "녹색 쓰레기통에 들어가면 무료입니다.",
        unit: "밴 한 대 분량",
        units: "밴 한 대 분량",
      },
    },
    plans: {
      "every-2-weeks": "2주마다",
      "every-4-weeks": "4주마다",
    },
  },
  "artificial-turf-cleaning": {
    includes:
      "낙엽과 배설물을 치우고, 잔디를 헹구며, 반려동물 자리는 냄새를 처리하고, 결을 빗어 세웁니다.",
    prep: "잔디에서 장난감과 가구를 치우시고, 옆문은 열어 두시며, 작업하는 동안 반려동물은 집 안에 있게 해 주세요.",
    measure: {
      label: "잔디 면적",
      unit: "제곱피트",
      units: "제곱피트",
      hint: "가로 곱하기 세로, 피트 단위. 20×20피트 마당은 400제곱피트입니다.",
    },
    plans: {
      "every-3-months": "3개월마다",
      "every-4-weeks": "4주마다, 개가 있는 마당용",
    },
  },
  "bbq-grill-cleaning": {
    includes:
      "그릴 망, 버너, 열 분산판, 그릴 내부를 긁고 기름때를 닦아 내며, 겉면을 닦고, 다시 조립해 불을 붙여 불꽃을 확인합니다.",
    prep: "그릴을 식혀 두시고, 가스통에 가스가 있는지 확인하시며, 숯 그릴이면 재를 비워 주세요.",
    measure: {
      label: "그릴 크기",
      options: {
        small: "작음: 버너 3개까지 또는 둥근 숯 그릴",
        medium: "보통: 버너 4~5개",
        large: "큼: 버너 6개 이상 또는 야외 주방 붙박이형",
      },
    },
    plans: { "twice-a-year": "1년에 두 번" },
  },
  "trash-can-cleaning": {
    includes: "쓰레기통마다 안팎을 씻고 냄새를 없앤 뒤 뒤집어 말립니다.",
    prep: "빈 쓰레기통을 저희가 닿을 수 있는 곳, 예를 들어 수거 트럭이 다녀간 뒤 길가에 두세요.",
    measure: { label: "쓰레기통", unit: "쓰레기통", units: "쓰레기통" },
    plans: { "every-4-weeks": "4주마다" },
  },
  "move-in-special": {
    includes:
      "빗물받이 청소와 낙수관 확인, 창문 20개 안팎 청소, 건조기 배기관 하나 청소, 차 두 대용 진입로 고압 세척, 쓰레기통 3개 세척을 하고, 끝나면 사진을 보내 드립니다.",
    prep: "옆문은 열어 두시고, 반려동물은 집 안에 있게 하시며, 쓰레기통은 비워 두세요. 창문 안쪽과 건조기 배기관 작업을 위해 들여보내 주시거나, 메모에 열쇠 보관함 비밀번호를 적어 주세요.",
    extras: {
      "more-windows": {
        label: "창문 추가, 안팎",
        hint: "20개 포함. 창틀 하나를 한 번씩 세세요.",
        unit: "창문",
        units: "창문",
      },
      "three-car-driveway": {
        label: "차 두 대 대신 세 대용 진입로",
      },
      "more-cans": {
        label: "쓰레기통 추가",
        hint: "3개 포함.",
        unit: "쓰레기통",
        units: "쓰레기통",
      },
    },
  },
  "holiday-light-hanging": {
    includes:
      "조명을 점검하고, 플라스틱 클립으로(못이나 스테이플 없이) 지붕 가장자리를 따라 걸며, 전원을 연결해 확인합니다.",
    prep: "조명, 연장선, 타이머를 현관 근처에 두시고, 바깥 콘센트가 되는지 확인해 주세요. 옆문은 열어 두세요.",
    measure: roofline,
  },
  "holiday-light-takedown": {
    includes: "조명과 클립을 떼어 감고, 포장해서 말씀하신 곳에 둡니다.",
    prep: "조명을 담을 상자나 통을 두시고, 둘 곳을 메모에 적어 주세요.",
    measure: roofline,
  },
};
