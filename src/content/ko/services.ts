import type { Translation } from "@/content/i18n";

/**
 * Korean names and one-line summaries for the services in
 * config/services.ts, keyed by slug. A service that is turned on must have
 * an entry here (tests/languages.test.ts checks), so a new service never shows
 * up in English on the Korean pages.
 *
 * Draft translation, Dec 9, 2026. Not yet read by a Korean speaker; see
 * docs/TRANSLATIONS.md.
 */
export const services: Translation["services"] = {
  "gutter-cleaning": {
    name: "빗물받이 청소",
    summary: "낙엽, 솔잎, 흙을 치워 빗물이 낙수관으로 잘 흘러가게 합니다.",
  },
  "downspout-flushing": {
    name: "낙수관 뚫기",
    summary: "낙수관과 꺾이는 부분에 막힌 것을 찾아서 없앱니다.",
  },
  "gutter-repair": {
    name: "빗물받이 수리",
    summary: "처진 빗물받이, 새는 이음새, 벽에서 떨어지는 낙수관을 고칩니다.",
  },
  "gutter-guard-installation": {
    name: "빗물받이 보호망 설치",
    summary: "큰 낙엽이 빗물받이에 들어가지 못하게 막는 망입니다.",
  },
  "roof-edge-debris-removal": {
    name: "지붕 가장자리 청소",
    summary:
      "지붕 가장자리와 골짜기의 쓰레기가 빗물받이로 떨어지기 전에 치웁니다.",
  },
  "window-cleaning": {
    name: "창문 청소",
    summary:
      "안팎의 유리, 창틀, 창턱을 깨끗하게, 원하시면 방충망과 레일까지 청소합니다.",
  },
  "dryer-vent-cleaning": {
    name: "건조기 배기관 청소",
    summary: "배기관에 쌓인 보풀을 없애 건조기가 공기를 잘 내보내게 합니다.",
  },
  "soft-washing": {
    name: "저압 세척",
    summary: "사이딩, 스투코, 나무 울타리를 부드럽게 세척합니다.",
  },
  "solar-panel-cleaning": {
    name: "태양광 패널 청소",
    summary: "패널에 쌓인 먼지, 꽃가루, 새 배설물을 깨끗이 닦아 냅니다.",
  },
  "driveway-and-concrete-cleaning": {
    name: "진입로·콘크리트 청소",
    summary:
      "진입로, 보도, 파티오의 고압 세척, 기름·녹 얼룩 제거, 코팅까지 해 드립니다.",
  },
  "yard-care-and-landscaping": {
    name: "정원 관리",
    summary:
      "잔디 깎기, 가지치기, 잡초 뽑기, 새 멀치 깔기, 낙엽 청소를 합니다.",
  },
  "artificial-turf-cleaning": {
    name: "인조 잔디 청소",
    summary:
      "낙엽과 쓰레기를 치우고, 반려동물 냄새를 없애고, 잔디를 빗어 결을 세웁니다.",
  },
  "bbq-grill-cleaning": {
    name: "바비큐 그릴 청소",
    summary:
      "그릴 망, 버너, 그릴 내부를 긁고 기름때를 닦아 낸 뒤 다시 조립하고 불이 잘 붙는지 확인합니다.",
  },
  "dumpster-area-cleaning": {
    name: "쓰레기통 구역 청소",
    summary:
      "상가, HOA, 아파트 건물의 대형 쓰레기통과 그 주변 구역을 고압으로 세척합니다.",
  },
  "holiday-light-installation": {
    name: "크리스마스 조명 설치",
    summary:
      "지붕 가장자리를 따라 조명을 걸고, 연휴가 끝나면 떼어서 정리해 드립니다.",
  },
  "permanent-lighting-installation": {
    name: "상시 조명 설치",
    summary:
      "지붕 가장자리에 일 년 내내 달아 두고 명절마다, 매일 저녁 켜는 LED 조명입니다.",
  },
  "gate-and-garage-door-repair": {
    name: "대문·차고 문 수리",
    summary:
      "처지거나, 걸리거나, 잘 닫히지 않는 대문, 대문 모터, 차고 문을 고칩니다.",
  },
  "mailbox-repair-and-replacement": {
    name: "우편함 수리·교체",
    summary:
      "기둥을 바로 세우고, 부서진 문과 깃발을 고치며, 낡은 우편함을 교체합니다.",
  },
  "welding-repairs": {
    name: "용접 수리",
    summary:
      "부러진 대문, 난간, 받침대 등 집과 마당의 금속 부품을 용접해 고칩니다.",
  },
  "stump-grinding": {
    name: "그루터기 제거",
    summary:
      "나무 그루터기를 땅 밑까지 갈아 내어 그 자리에 심거나 잔디를 깎을 수 있게 합니다.",
  },
  "junk-removal": {
    name: "폐기물 수거",
    summary:
      "낡은 가구, 정원 쓰레기, 차고를 차지한 물건들을 실어서 가져갑니다.",
  },
  handyman: {
    name: "간단한 집안일",
    summary: "쓰레기통, 보도, 낙서, 지붕 이끼 등 작은 일들을 해 드립니다.",
  },
};

/** Korean headings for the service groups on the services page. */
export const groups: Translation["groups"] = {
  gutters: "빗물받이",
  home: "주택 청소",
  concrete: "진입로·콘크리트",
  yard: "정원",
  lighting: "조명",
  repairs: "수리·폐기물 수거",
};
