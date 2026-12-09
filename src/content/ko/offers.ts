import type { Translation } from "@/content/i18n";

/**
 * Korean names and one-line descriptions for the jobs in config/offers.ts,
 * keyed by offer id. Prices always come from config/offers.ts, so they never
 * drift from the English pages. Every offer must have an entry here
 * (tests/languages.test.ts checks).
 *
 * Draft translation, Dec 9, 2026. Not yet read by a Korean speaker; see
 * docs/TRANSLATIONS.md.
 */
export const offers: Translation["offers"] = {
  "gutter-cleaning": {
    name: "빗물받이 청소",
    blurb: "가격은 집 크기와 층수에 따라 달라집니다.",
  },
  "window-cleaning": {
    name: "창문 청소, 안팎",
    blurb:
      "창문당 가격, 양쪽 면. 창틀 하나를 한 번씩 세시고, 미닫이문은 하나로 셉니다.",
  },
  "window-cleaning-outside": {
    name: "창문 청소, 바깥쪽만",
    blurb:
      "창문당 가격, 바깥 유리만. 전체 청소 사이에, 또는 빗물받이 청소와 함께 하기 좋습니다.",
  },
  "dryer-vent-cleaning": {
    name: "건조기 배기관 청소",
    blurb: "건조기 배기관 하나당 정해진 가격입니다.",
  },
  "house-soft-wash": {
    name: "주택 저압 세척",
    blurb: "가격은 집 크기와 층수에 따라 달라집니다.",
  },
  "fence-soft-wash": {
    name: "울타리 저압 세척",
    blurb:
      "가격은 높이 6피트까지의 나무 또는 비닐 울타리 길이에 따라 달라집니다.",
  },
  "solar-panel-cleaning": {
    name: "태양광 패널 청소",
    blurb: "패널당 가격. 태양광 앱이나 길에서 패널 수를 세어 보세요.",
  },
  "driveway-cleaning": {
    name: "진입로·콘크리트 청소",
    blurb: "가격은 진입로 크기에 보도, 파티오, 얼룩을 더해 정해집니다.",
  },
  "asphalt-sealcoating": {
    name: "아스팔트 진입로 실코팅",
    blurb:
      "가격은 진입로 크기에 따라 달라집니다. 맑은 날에 작업하며, 비 소식이 있으면 날짜를 옮깁니다.",
  },
  "concrete-sealing": {
    name: "콘크리트 진입로 코팅",
    blurb:
      "가격은 진입로 크기에 따라 달라집니다. 콘크리트가 깨끗하고 말라 있어야 합니다.",
  },
  "dumpster-area-cleaning": {
    name: "쓰레기통 구역 청소",
    blurb:
      "가격은 구역에 있는 대형 쓰레기통 수에 따라 달라집니다. 더 큰 구역은 사진을 보내 주시면 가격을 알려 드립니다.",
  },
  "lawn-mowing": {
    name: "잔디 깎기",
    blurb: "가격은 잔디밭 크기에 따라 달라집니다. 정기 방문이면 더 저렴합니다.",
  },
  "yard-work": {
    name: "정원 일, 시간제",
    blurb: "낙엽 청소, 잡초 뽑기, 가지치기, 멀치. 시간은 직접 정하세요.",
  },
  "artificial-turf-cleaning": {
    name: "인조 잔디 청소",
    blurb:
      "가격은 잔디 면적에 따라 달라지며, 반려동물 냄새 처리가 포함됩니다. 정기 방문이면 더 저렴합니다.",
  },
  "bbq-grill-cleaning": {
    name: "바비큐 그릴 청소",
    blurb: "가격은 가스 또는 숯 그릴의 크기에 따라 달라집니다.",
  },
  "trash-can-cleaning": {
    name: "쓰레기통 세척",
    blurb: "길가에서 바로 씻고 냄새를 없앱니다. 쓰레기 수거일로 예약하세요.",
  },
  "dog-waste-cleanup": {
    name: "반려견 배설물 청소, 1회",
    blurb: "마당 전체를 한 번 청소합니다. 파티나 이사 전에 좋습니다.",
  },
  "dog-waste-pickup": {
    name: "반려견 배설물 정기 수거",
    blurb: "매주 또는 2주마다 같은 요일에 방문합니다.",
  },
  "move-in-special": {
    name: "입주 패키지",
    blurb:
      "빗물받이, 창문 20개 안팎, 건조기 배기관, 차 두 대용 진입로, 쓰레기통 3개를 한 번의 방문으로. 작업을 하나씩 예약하는 것보다 저렴합니다.",
  },
  "holiday-light-hanging": {
    name: "크리스마스 조명 설치",
    blurb: "가지고 계신 조명을 지붕 가장자리에 걸어 드립니다. 피트당 가격.",
  },
  "holiday-light-takedown": {
    name: "크리스마스 조명 철거",
    blurb: "연휴가 끝나면 조명을 떼어서 정리해 드립니다.",
  },
  "window-screens": {
    name: "방충망 수리",
    blurb:
      "찢어지거나 낡은 방충망은 새 망으로, 휘거나 잃어버린 틀은 새로 만들어 드립니다.",
  },
  "downspout-extensions": {
    name: "낙수관 연장",
    blurb:
      "낙수관마다 연장관과 받침을 달아 빗물이 집에서 멀리 흘러가게 합니다.",
  },
  "fence-staining": {
    name: "울타리 스테인 칠",
    blurb:
      "가격은 높이 6피트까지의 나무 울타리 길이에 따라 달라집니다. 스테인 포함.",
  },
  "deck-staining": {
    name: "나무 데크 스테인 칠",
    blurb: "가격은 지면 높이 나무 데크의 크기에 따라 달라집니다. 스테인 포함.",
  },
  "tv-mounting": {
    name: "TV 벽걸이 설치",
    blurb:
      "TV를 벽의 샛기둥에 고정해 반듯하게 걸어 드립니다. 브래킷은 준비해 주세요.",
  },
  "handyman-hours": {
    name: "간단한 집안일, 시간제",
    blurb:
      "가구 조립, 높은 곳 전구 교체, 화재경보기 배터리 등 작은 일들. 시간은 직접 정하세요.",
  },
  "trash-can-valet": {
    name: "쓰레기통 내놓기·들여놓기",
    blurb:
      "매주 쓰레기통을 길가에 내놓고 다시 들여놓습니다. 수거일 전날로 예약하세요.",
  },
  "solar-bird-proofing": {
    name: "태양광 패널 조류 방지",
    blurb:
      "패널 가장자리에 철망을 둘러 비둘기가 밑에 둥지를 틀지 못하게 합니다.",
  },
};
