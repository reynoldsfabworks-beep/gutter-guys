import type { Translation } from "@/content/i18n";

/**
 * Arabic names and one-line summaries for the services in
 * config/services.ts, keyed by slug. A service that is turned on must have
 * an entry here (tests/languages.test.ts checks).
 *
 * Draft translation, Dec 8, 2026. Not yet read by an Arabic speaker; see
 * docs/TRANSLATIONS.md.
 */
export const services: Translation["services"] = {
  "gutter-cleaning": {
    name: "تنظيف المزاريب",
    summary:
      "نزيل الأوراق وإبر الصنوبر والأتربة ليجري ماء المطر نحو أنابيب التصريف.",
  },
  "downspout-flushing": {
    name: "تسليك أنابيب التصريف",
    summary: "نحدد ما يسد أنابيب التصريف وأكواعها ونزيله.",
  },
  "gutter-repair": {
    name: "إصلاح المزاريب",
    summary:
      "نصلح المزاريب المتدلية والوصلات التي تسرّب وأنابيب التصريف المفكوكة.",
  },
  "gutter-guard-installation": {
    name: "تركيب أغطية المزاريب",
    summary: "أغطية تمنع الأوراق الكبيرة من دخول المزاريب.",
  },
  "roof-edge-debris-removal": {
    name: "تنظيف حافة السطح",
    summary: "نزيل المخلفات من حواف السطح وتجاويفه قبل أن تسقط في المزراب.",
  },
  "window-cleaning": {
    name: "تنظيف النوافذ",
    summary:
      "زجاج وإطارات وعتبات نظيفة من الداخل والخارج، والشبك والمجاري أيضًا إن رغبت.",
  },
  "dryer-vent-cleaning": {
    name: "تنظيف فتحة تهوية المجفف",
    summary: "نزيل الوبر من مجرى التهوية ليتنفس المجفف.",
  },
  "soft-washing": {
    name: "الغسل اللطيف",
    summary: "غسل بضغط منخفض للواجهات والجص والأسوار الخشبية.",
  },
  "solar-panel-cleaning": {
    name: "تنظيف الألواح الشمسية",
    summary: "نزيل الغبار وحبوب اللقاح وفضلات الطيور عن ألواحك.",
  },
  "driveway-and-concrete-cleaning": {
    name: "تنظيف الممرات والخرسانة",
    summary:
      "غسل بالضغط، وإزالة بقع الزيت والصدأ، وطلاء عازل لممرات السيارات والأرصفة والفناءات.",
  },
  "yard-care-and-landscaping": {
    name: "العناية بالحديقة",
    summary:
      "قص العشب والتقليم وإزالة الأعشاب الضارة وفرش النشارة وتنظيف الأوراق.",
  },
  "artificial-turf-cleaning": {
    name: "تنظيف العشب الصناعي",
    summary:
      "نزيل الأوراق والمخلفات، ونعالج روائح الحيوانات الأليفة، ونمشّط العشب ليقف من جديد.",
  },
  "bbq-grill-cleaning": {
    name: "تنظيف شوايات الباربكيو",
    summary:
      "نكشط الشبكات والشعلات وداخل الشواية ونزيل الدهون وننظفها بالفرك، ثم نعيد تركيبها ونشعلها.",
  },
  "dumpster-area-cleaning": {
    name: "تنظيف منطقة حاويات القمامة",
    summary:
      "غسل حاويات القمامة ومناطقها بالضغط، للأعمال التجارية وجمعيات الملاك (HOA) والمباني السكنية.",
  },
  "holiday-light-installation": {
    name: "تركيب أضواء الأعياد",
    summary: "نعلّق أضواءك على طول السطح، وبعد الأعياد ننزعها ونخزنها.",
  },
  "permanent-lighting-installation": {
    name: "تركيب إضاءة دائمة",
    summary:
      "أضواء LED تُوصل بالكهرباء وتبقى على حافة السطح طوال العام، لكل عيد ولكل ليلة.",
  },
  "gate-and-garage-door-repair": {
    name: "إصلاح البوابات وأبواب المرآب",
    summary:
      "نصلح البوابات ومحركاتها وأبواب المرآب التي تتدلى أو تعلق أو لا تُغلق.",
  },
  "mailbox-repair-and-replacement": {
    name: "إصلاح صناديق البريد واستبدالها",
    summary:
      "نقوّم الأعمدة، ونصلح الأبواب والأعلام المكسورة، ونستبدل صناديق البريد البالية.",
  },
  "welding-repairs": {
    name: "إصلاحات باللحام",
    summary:
      "نلحم البوابات والدرابزين والحوامل وغيرها من القطع المعدنية المكسورة في المنزل والحديقة.",
  },
  "stump-grinding": {
    name: "طحن جذوع الأشجار",
    summary:
      "نطحن جذوع الأشجار إلى ما تحت سطح الأرض لتتمكن من الزراعة أو قص العشب فوقها.",
  },
  "junk-removal": {
    name: "نقل الأغراض القديمة",
    summary: "نحمّل الأثاث القديم ومخلفات الحديقة وأغراض المرآب وننقلها.",
  },
  handyman: {
    name: "أعمال الصيانة",
    summary:
      "صناديق القمامة والأرصفة والكتابة على الجدران والطحالب على السطح وأعمال أخرى.",
  },
};

/** Arabic headings for the service groups on the services page. */
export const groups: Translation["groups"] = {
  gutters: "المزاريب",
  home: "تنظيف المنزل",
  concrete: "الممرات والخرسانة",
  yard: "الحديقة",
  lighting: "الإضاءة",
  repairs: "الإصلاحات والنقل",
};
