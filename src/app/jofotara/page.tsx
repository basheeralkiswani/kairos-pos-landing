import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import RevealObserver from "@/components/RevealObserver";
import { PLANS, TRIAL_DAYS, waUrl } from "@/lib/constants";
import { ORG_ID, SITE_URL } from "@/lib/org";

// دليل جوفوترة (إعادة كتابة كاملة 2026-12-06). النسخة السابقة كانت خمس أسئلة عامة بلا
// أرقام ولا مصادر. هذه مبنيّة على ما يسأله الناس فعلاً في البحث وفي مساعدات الذكاء
// الاصطناعي: من الملزم، السقوف، التسجيل، Client-Id، الغرامات، انقطاع النت، المرتجع.
//
// ⚠️ قاعدتان لكل تعديل:
// 1) **الأرقام القانونية ثوابت مؤرَّخة** (FACTS_SEEN) — نفس قاعدة أسعار المنافسين في
//    صفحات «بديل …». السقوف وبيانات الفاتورة مقروءة من خبر الدائرة نفسها (SOURCES[1])؛
//    مواد العقوبات (64 و66) والمرحلة الثانية (1/4/2025) مقروءة من ملخّصات تنقل عن
//    القانون وليست من نصّه مباشرة، ولهذا صيغت بـ«حسب…» ومعها رابط النص. عند كل مراجعة
//    أعد قراءة المصادر وحدّث FACTS_SEEN و UPDATED_ISO معاً.
// 2) **كل ما يُقال عن كايروس يعمل اليوم** — المرجع docs/kairos-cloud/JOFOTARA.md في
//    مستودع الـ POS. حدود مكتوبة هنا عن قصد ولا تُحذف ما دامت قائمة:
//    · الفاتورة تُرسل برمز «نقدي» لكل المبيعات (رموز الذمم 021/022/023 غير مُصدَرة بعد).
//    · لا طابور إعادة إرسال تلقائي على الويب: المعلّقة تُعاد بضغطة من سجل الطلبات.
//    · البيع بلا إنترنت للكاشير الخفيف فقط — الأونلاين لا يبيع بلا خط أصلاً.
const FACTS_SEEN = "كانون الأول 2026";
const PUBLISHED_ISO = "2026-07-21";
const UPDATED_ISO = "2026-12-06";
const BASIC = PLANS[0];
const PORTAL = "portal.jofotara.gov.jo";

export const metadata: Metadata = {
  title: "جوفوترة: دليل نظام الفوترة الوطني في الأردن 2026 | Kairos POS",
  description:
    "كل ما يُسأل عن جو فوترة (JoFotara): من الملزم ومن المستثنى، سقف 75 ألف دينار، التسجيل واستخراج Client ID و Secret Key، ربط الكاشير، الغرامات، وماذا يحدث عند انقطاع الإنترنت — بمصادر دائرة ضريبة الدخل والمبيعات.",
  keywords: [
    "جوفوترة",
    "جو فوترة",
    "JoFotara",
    "نظام الفوترة الوطني",
    "نظام الفوترة الوطني الأردني",
    "الفوترة الإلكترونية الأردن",
    "من الملزم بنظام الفوترة الوطني",
    "التسجيل في نظام الفوترة الوطني",
    "غرامة عدم إصدار فاتورة الأردن",
    "ربط الكاشير بجوفوترة",
    "نظام كاشير مربوط مع الفوترة الوطنية",
    "Client ID Secret Key جوفوترة",
    "تسلسل مصدر الدخل",
    "الفوترة الوطنية للمطاعم",
  ],
  alternates: { canonical: "/jofotara" },
  openGraph: {
    type: "article",
    locale: "ar_JO",
    url: "/jofotara",
    title: "جوفوترة: دليل نظام الفوترة الوطني في الأردن 2026",
    description:
      "من الملزم ومن المستثنى، التسجيل وبيانات الربط، الغرامات، المرتجعات وانقطاع الإنترنت — وكيف يرسل الكاشير فواتيرك لجوفوترة لحظة البيع.",
  },
};

const SECTIONS = [
  { id: "short", title: "الجواب باختصار" },
  { id: "what", title: "ما هي جوفوترة؟" },
  { id: "who", title: "من الملزم ومن المستثنى؟" },
  { id: "types", title: "أنواع الفواتير" },
  { id: "receipt", title: "ماذا يجب أن تحمل الفاتورة؟" },
  { id: "ways", title: "ثلاث طرق للإصدار" },
  { id: "register", title: "التسجيل وبيانات الربط" },
  { id: "kairos", title: "جوفوترة داخل كايروس" },
  { id: "offline", title: "إذا انقطع الإنترنت" },
  { id: "returns", title: "المرتجع وتصحيح الفاتورة" },
  { id: "penalties", title: "الغرامات والعقوبات" },
  { id: "mistakes", title: "أخطاء شائعة" },
  { id: "faq", title: "أسئلة شائعة" },
  { id: "sources", title: "المصادر الرسمية" },
];

// السقوف كما وردت في خبر الدائرة (SOURCES[1]). «المطاعم الشعبية» من التعليمات رقم 1 لسنة 2019.
const EXEMPT = [
  {
    who: "البقالات والميني ماركت والسوبرماركت والمحلات المشابهة المرخّصة",
    cap: "أقل من 75,000 دينار مبيعات سنوية",
  },
  { who: "الحِرف المرخّصة", cap: "أقل من 30,000 دينار إيرادات سنوية" },
  { who: "المخابز التي تبيع الخبز فقط", cap: "أقل من 150,000 دينار مبيعات سنوية" },
];

const RECEIPT_FIELDS = [
  "رقم متسلسل للفاتورة",
  "اسم البائع كاملاً وعنوانه",
  "الرقم الضريبي للبائع إن كان مسجّلاً في ضريبة المبيعات، أو الرقم الوطني إن لم يكن",
  "تاريخ تنظيم الفاتورة وإصدارها",
  "نوع السلعة أو الخدمة وكميتها وقيمتها، والقيمة الإجمالية",
  "اسم المشتري في البيع الآجل (الذمم) أو بالتقسيط",
  "رمز QR الذي يعود من النظام بعد قبول الفاتورة",
];

const WAYS = [
  {
    name: "البوابة الإلكترونية",
    how: `تكتب كل فاتورة بيدك على ${PORTAL}`,
    fit: "من يصدر فواتير قليلة: مكتب خدمات، مهني، مورد بخمس فواتير في الأسبوع.",
    cost: "مجانية",
  },
  {
    name: "تطبيق الجوال",
    how: "نفس البوابة من الهاتف",
    fit: "عدد قليل من الفواتير خارج المكتب.",
    cost: "مجاني",
  },
  {
    name: "الربط مع نظامك (API)",
    how: "الكاشير أو البرنامج المحاسبي يرسل الفاتورة لحظة البيع ويطبع عليها رمز QR",
    fit: "مطعم أو كافيه أو سوبرماركت أو محل يبيع عشرات الفواتير يومياً.",
    cost: "الخدمة الحكومية مجانية — تدفع ثمن برنامجك فقط",
  },
];

const REGISTER_STEPS = [
  {
    t: "ادخل إلى بوابة الفوترة الوطنية",
    d: `من موقع دائرة ضريبة الدخل والمبيعات (الخدمات الإلكترونية ← الفوترة الوطني) أو مباشرة من ${PORTAL}، وسجّل الدخول بالرقم الضريبي لمنشأتك واسم المستخدم وكلمة المرور، أو أنشئ الحساب إن لم يكن لك حساب.`,
  },
  {
    t: "راجع مصادر الدخل",
    d: "لكل نشاط مسجّل باسمك «تسلسل مصدر دخل». الفاتورة يجب أن تصدر على تسلسل النشاط الصحيح — وهذا أكثر سبب لرفض الفواتير في أول يوم.",
  },
  {
    t: "افتح «ربط الأجهزة» وأنشئ ربطاً جديداً",
    d: "اكتب اسماً للجهاز واختر تسلسل مصدر الدخل، ثم اضغط إضافة.",
  },
  {
    t: "انسخ رقم المستخدم (Client-Id) والمفتاح السري (Secret-Key)",
    d: "هذان مع تسلسل مصدر الدخل هي كل ما يحتاجه نظام الكاشير. عامِل المفتاح السري معاملة كلمة المرور: لا ترسله في مجموعة واتساب ولا تكتبه على ورقة عند الصندوق.",
  },
  {
    t: "أدخلها في نظامك وأصدر أول فاتورة",
    d: "لا يوجد نظام تجريبي عام: أول فاتورة ترسلها فاتورة حقيقية. أصدر واحدة صغيرة، تأكد أنها ظهرت في البوابة وأن رمز QR يُقرأ، ثم ابدأ البيع.",
  },
];

const KAIROS_FLOW = [
  {
    t: "لحظة البيع",
    d: "الكاشير يضغط «دفع» كعادته. النظام يكوّن الفاتورة بالصيغة المطلوبة ويرسلها لجوفوترة، ويطبع الإيصال وعليه رمز QR ورقم الفاتورة — من أول ورقة، وبلا أي خطوة إضافية.",
  },
  {
    t: "طاولات المطعم",
    d: "الطلب المفتوح على الطاولة لا يُرسل مع كل إضافة: تصدر فاتورة واحدة بالإجمالي النهائي عند تسوية الحساب.",
  },
  {
    t: "ضريبة مبيعات أو دخل",
    d: "تختار نوع فاتورتك مرة واحدة من الإعدادات: فاتورة دخل لغير المسجّل، أو ضريبة مبيعات عامة أو خاصة للمسجّل. ولكل صنف نسبته، والصنف المعفى يظهر معفى في الفاتورة نفسها بجانب الخاضع.",
  },
  {
    t: "ترقيم لا يتكرّر",
    d: "رقم الفاتورة يُحجز قبل الإرسال. إن أعيد الإرسال لأي سبب خرجت بالرقم نفسه، فلا تصل الدائرة فاتورتان عن بيعة واحدة.",
  },
  {
    t: "المرتجع يصدر إشعاره",
    d: "إرجاع صنف من فاتورة مرسلة يُصدر إشعاراً دائناً يشير إلى الفاتورة الأصلية ومعه السبب — تلقائياً، بلا دخول إلى البوابة.",
  },
  {
    t: "المفتاح السري محفوظ",
    d: "تُدخله مرة واحدة فيُحفظ على الخادم، ولا يُعرض بعدها على الشاشة ولا ينزل إلى أجهزة الكاشير.",
  },
];

const MISTAKES = [
  {
    t: "«محلي صغير، إذن أنا معفى»",
    d: "الاستثناء مربوط بنوع النشاط وبسقف المبيعات معاً. محل ملابس أو موبايلات أو كافيه ليس في قائمة المستثنين أصلاً، مهما كان صغيراً.",
  },
  {
    t: "الخلط بين التسجيل في ضريبة المبيعات والفوترة",
    d: "غير المسجّل في ضريبة المبيعات ملزم بالفاتورة أيضاً — يصدر «فاتورة دخل» بلا ضريبة. الفرق في نوع الفاتورة لا في وجودها.",
  },
  {
    t: "تسلسل مصدر دخل خاطئ",
    d: "بيانات الربط مستخرجة على نشاط والفواتير تُرسل على نشاط آخر. راجعه قبل أول فاتورة.",
  },
  {
    t: "فواتير «للتجربة»",
    d: "كل فاتورة تصل النظام تُسجَّل مبيعاً باسمك. جرّب بفاتورة حقيقية صغيرة لا بعشرين وهمية.",
  },
  {
    t: "حذف فاتورة مرسلة أو تعديلها",
    d: "الفاتورة المقبولة نهائية. التصحيح بإشعار دائن (مرتجع) ثم فاتورة جديدة صحيحة.",
  },
  {
    t: "اعتبار انقطاع الخط رفضاً",
    d: "الفاتورة التي لم تصل «معلّقة» وليست مرفوضة: تُعاد بالرقم نفسه، ولا تُصدَر من جديد برقم آخر.",
  },
  {
    t: "لا أحد يتابع المعلّقة والمرفوضة",
    d: "الفاتورة التي رفضها النظام لم تصدر بعد. اجعل مراجعتها عادة يومية عند إغلاق الوردية.",
  },
];

const FAQ = [
  {
    q: "ما هي جوفوترة (نظام الفوترة الوطني) بكلمات بسيطة؟",
    a: `جوفوترة (JoFotara) هي نظام الفوترة الوطني الإلكتروني التابع لدائرة ضريبة الدخل والمبيعات في الأردن. كل فاتورة بيع تصدرها تُسجَّل في النظام لحظة إصدارها وتعود برمز QR يُطبع عليها. تصدرها من البوابة ${PORTAL} يدوياً، أو من نظام كاشير مربوط يرسلها تلقائياً.`,
  },
  {
    q: "هل نظام الفوترة الوطني إلزامي على مطعمي أو محلي؟",
    a: "القاعدة أن كل من يبيع سلعة أو خدمة في المملكة بقيمة دينار فأكثر ملزم بإصدار فاتورة عبر النظام، ومنهم المطاعم والكافيهات والمحلات. المستثنى فئات محددة تحت سقوف مبيعات: البقالات والسوبرماركت وما يشابهها تحت 75,000 دينار سنوياً، الحِرف المرخّصة تحت 30,000، ومخابز الخبز فقط تحت 150,000. السقوف قد تتغيّر، فتأكد من وضعك مع الدائرة أو محاسبك.",
  },
  {
    q: "أنا غير مسجّل في ضريبة المبيعات — هل تلزمني جوفوترة؟",
    a: "نعم إن لم تكن من الفئات المستثناة. الإلزام بالفاتورة مصدره قانون ضريبة الدخل لا قانون المبيعات. غير المسجّل في ضريبة المبيعات يصدر «فاتورة دخل» بلا ضريبة مبيعات، والمسجّل يصدر فاتورة ضريبة مبيعات.",
  },
  {
    q: "هل التسجيل في جوفوترة مجاني؟",
    a: "نعم. الانضمام إلى النظام والإصدار من البوابة أو التطبيق والربط نفسه بلا رسوم حكومية. ما تدفعه هو ثمن برنامج الكاشير أو المحاسبة إن اخترت الربط.",
  },
  {
    q: "من أين أحصل على Client ID و Secret Key؟",
    a: `سجّل الدخول إلى ${PORTAL} بالرقم الضريبي لمنشأتك، افتح «ربط الأجهزة»، أنشئ ربطاً جديداً، اكتب اسماً للجهاز واختر تسلسل مصدر الدخل. تعرض البوابة بعدها رقم المستخدم (Client-Id) والمفتاح السري (Secret-Key). هذان مع تسلسل مصدر الدخل هي بيانات الربط الثلاثة.`,
  },
  {
    q: "ما هو تسلسل مصدر الدخل؟",
    a: "رقم يميّز كل نشاط مسجّل باسمك لدى الدائرة. الفاتورة تُحسب على النشاط الذي تحمل تسلسله، وبيانات الربط تُستخرج على تسلسل بعينه. إن كان لك نشاطان فلكل واحد تسلسله، والخلط بينهما من أكثر أسباب رفض الفواتير.",
  },
  {
    q: "كم غرامة عدم إصدار الفاتورة في الأردن؟",
    a: "العقوبات مصدرها قانون ضريبة الدخل لا نظام الفوترة. حسب المادة 64: ضريبة مضافة من 200 إلى 500 دينار عند الامتناع عن إصدار فاتورة طلبها الزبون أو عدم مسك السجلات، وتتضاعف عند التكرار. وحسب المادة 66: عدم إصدار فاتورة أصولية يُعدّ من أفعال التهرب الضريبي، وعقوبته غرامة تعادل الفرق الضريبي، مع الحبس عند التكرار. المبلغ يتبع الحالة، فاسأل الدائرة أو مستشاراً ضريبياً.",
  },
  {
    q: "هل أحتاج اسم كل زبون على الفاتورة؟",
    a: "لا. في البيع النقدي العادي لا يُطلب اسم المشتري. الاسم مطلوب في البيع الآجل (الذمم) والتقسيط، وإذا زادت قيمة الفاتورة على 10,000 دينار فعلى البائع أن يثبت استلام المشتري لها.",
  },
  {
    q: "ماذا يحدث للفاتورة إذا انقطع الإنترنت؟",
    a: "البوابة اليدوية تتوقف مع الخط. في كايروس، الكاشير الخفيف يكمل البيع والطباعة بلا إنترنت ويحفظ الفاتورة على الجهاز، وحين يعود الاتصال تتزامن وتُرسل إلى جوفوترة، ورمز QR يظهر عند إعادة طباعتها من سجل الطلبات. وإن بقيت فاتورة معلّقة لأن البوابة نفسها لم تردّ، تعيد إرسالها بضغطة من سجل الطلبات بالرقم نفسه.",
  },
  {
    q: "هل أستطيع حذف فاتورة أُرسلت إلى جوفوترة أو تعديلها؟",
    a: "لا. الفاتورة المقبولة لا تُحذف ولا تُعدَّل عند الدائرة. الطريق الوحيد إشعار دائن (فاتورة إرجاع) يشير إلى الفاتورة الأصلية ومعه سبب، ثم فاتورة جديدة صحيحة إن لزم. في كايروس، المرتجع على فاتورة مرسلة يُصدر الإشعار الدائن تلقائياً.",
  },
  {
    q: "هل يوجد نظام تجريبي لجوفوترة أجرّب عليه؟",
    a: "لا توجد بيئة تجريبية عامة في الأدلة الرسمية، فأول فاتورة ترسلها فاتورة حقيقية باسم منشأتك. أصدر فاتورة واحدة صغيرة، تأكد أنها ظهرت في البوابة وأن رمز QR يُقرأ، ثم ابدأ. نفعل هذا معك عند التركيب.",
  },
  {
    q: "كيف أتأكد أن رمز QR على الفاتورة صحيح؟",
    a: "امسحه من تطبيق «سند» الحكومي: يعرض بيانات الفاتورة كما سُجّلت في النظام. الرمز لا يولّده برنامج الكاشير؛ يعود من النظام بعد قبول الفاتورة، والبرنامج يحفظه ويطبعه.",
  },
  {
    q: "هل يكفي الكاشير وحده أم أحتاج برنامج فوترة منفصلاً؟",
    a: "يكفي إن كان الكاشير نفسه مربوطاً مع جوفوترة. في كايروس الربط داخل النظام في كل الباقات: الفاتورة تُرسل من شاشة البيع نفسها، بلا برنامج ثانٍ ولا اشتراك منفصل ولا إعادة إدخال.",
  },
  {
    q: "هل أستطيع إصدار فاتورة واحدة لمبيعات اليوم كله؟",
    a: "القاعدة في نظام الفوترة فاتورة لكل بيعة قيمتها دينار فأكثر. الكاشير المربوط يرسل كل فاتورة لحظة بيعها فلا يبقى سبب للتجميع. إن كانت لنشاطك معاملة خاصة فمرجعها التعليمات النافذة أو الدائرة.",
  },
  {
    q: "كم سنة أحتفظ بالفواتير؟",
    a: "أربع سنوات على الأقل حسب قانون ضريبة الدخل، وأطول إن كان هناك نزاع ضريبي. الفواتير الصادرة عبر النظام الوطني محفوظة فيه، وكايروس يحتفظ بسجل طلباتك كاملاً فلا تعتمد على دفاتر ورقية.",
  },
  {
    q: "كم يأخذ ربط كايروس مع جوفوترة وكم يكلّف؟",
    a: `الربط نفسه دقائق: تُدخل الرقم الضريبي واسم المنشأة وتسلسل مصدر الدخل و Client-Id و Secret-Key، وتضغط «اختبار الاتصال». نُجريه معك يوم التركيب. وهو مشمول في كل الباقات بلا رسم إضافي — من ${BASIC.price} ديناراً للسنة الأولى.`,
  },
  {
    q: "أبيع لشركات بالذمم — هل يناسبني كايروس؟",
    a: "اسم العميل يظهر على الفاتورة المرسلة، وحساب الذمم وكشف العميل داخل النظام. لكن الفواتير تُرسل اليوم بتصنيف «نقدي» لكل المبيعات. إن كان أغلب بيعك آجلاً لشركات تطلب تصنيف الذمم على الفاتورة، راسلنا قبل الاشتراك لنقول لك بصراحة إن كان يناسبك.",
  },
];

const SOURCES = [
  { href: `https://${PORTAL}`, label: "بوابة نظام الفوترة الوطني" },
  {
    href: "https://istd.gov.jo/EN/ListDetails/Billing_system_news/1044/10",
    label: "دائرة ضريبة الدخل والمبيعات — أخبار نظام الفوترة (الأساس القانوني، بيانات الفاتورة، السقوف)",
  },
  {
    href: "https://istd.gov.jo/ebv4.0/root_storage/en/eb_list_page/procedure_manual_for_linking_to_the_jordanian_national_electronic_invoicing_system.pdf",
    label: "دليل إجراءات الربط مع نظام الفوترة الوطني (ربط الأجهزة، Client-Id، Secret-Key)",
  },
  {
    href: "https://istd.gov.jo/EBV4.0/Root_Storage/AR/QRCODE/income2.pdf",
    label: "قانون ضريبة الدخل رقم 34 لسنة 2014 وتعديلاته (المواد 23 و64 و66)",
  },
];

const CTA_MSG = "مرحباً 👋 عندي استفسار عن ربط نظام نقاط البيع مع جوفوترة (الفوترة الوطنية).";

const H2 = "text-[26px] max-sm:text-[22px] font-extrabold leading-[1.4]";
const P = "text-muted text-[16px] mt-3 leading-[1.95]";
const CARD = "bg-surface border border-secondary rounded-2xl px-6 py-5 max-sm:px-5";
const A = "text-primary font-bold no-underline hover:underline";

export default function JofotaraPage() {
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "جوفوترة: دليل نظام الفوترة الوطني في الأردن 2026",
    inLanguage: "ar",
    datePublished: PUBLISHED_ISO,
    dateModified: UPDATED_ISO,
    about: [
      { "@type": "Thing", name: "نظام الفوترة الوطني الإلكتروني في الأردن", alternateName: ["جوفوترة", "جو فوترة", "JoFotara"] },
      { "@type": "GovernmentOrganization", name: "دائرة ضريبة الدخل والمبيعات", url: "https://istd.gov.jo" },
    ],
    author: { "@type": "Organization", "@id": ORG_ID, name: "Kairos POS", url: SITE_URL },
    publisher: { "@type": "Organization", "@id": ORG_ID, name: "Kairos POS", url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/jofotara`,
    citation: SOURCES.map((s) => s.href),
    description:
      "دليل عملي لنظام الفوترة الوطني (جوفوترة) في الأردن: من الملزم ومن المستثنى، التسجيل وبيانات الربط، أنواع الفواتير، الغرامات، المرتجعات، وانقطاع الإنترنت.",
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "جوفوترة", item: `${SITE_URL}/jofotara` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="glow w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(229,173,30,0.16),transparent_70%)] -top-[180px] -right-[120px] absolute" />
        <div className="glow w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(23,138,88,0.07),transparent_70%)] top-[55%] -left-[160px] absolute" />
      </div>

      <Navbar />

      <main className="max-w-[1240px] mx-auto px-7 max-sm:px-5 relative z-1 pt-[130px]">
        <header className="text-center max-w-[800px] mx-auto reveal">
          <div className="text-primary text-[13px] font-bold tracking-wide">
            دليل 2026 · آخر تحديث {FACTS_SEEN}
          </div>
          <h1 className="text-[clamp(30px,5vw,48px)] font-extrabold leading-[1.22] mt-2">
            جوفوترة: دليل نظام الفوترة <b className="text-primary">الوطني</b> في الأردن
          </h1>
          <p className="text-muted text-[17px] mt-5 leading-[1.85]">
            من الملزم ومن المستثنى، كيف تسجّل وتستخرج بيانات الربط، كم الغرامة، وماذا يحدث
            لفاتورتك إذا انقطع الإنترنت — الأسئلة التي يسألها أصحاب المطاعم والمحلات عن{" "}
            <b className="text-text">جو فوترة (JoFotara)</b>، بأجوبة مباشرة ومصادرها.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 justify-center">
            <Link href="/signup" className="btn-gold max-sm:w-full">
              ابدأ تجربة مجانية {TRIAL_DAYS} يوماً
            </Link>
            <a
              href={waUrl(CTA_MSG)}
              className="hit-44 inline-flex items-center gap-2 text-[15px] font-bold text-wa-ink no-underline hover:underline"
            >
              اسألنا عن الربط على واتساب
            </a>
          </div>
        </header>

        <div className="grid lg:grid-cols-[240px_1fr] gap-10 mt-14">
          {/* ── فهرس جانبي ─────────────────────────────────────────── */}
          <nav className="hidden lg:block" aria-label="محتويات الدليل">
            <div className="sticky top-[110px] bg-surface border border-secondary rounded-2xl p-5">
              <div className="text-[13px] font-bold text-primary mb-3">المحتويات</div>
              <ul className="space-y-1">
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="text-muted no-underline text-[14px] leading-[1.7] block py-0.5 hover:text-primary transition-colors"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* ── المحتوى ────────────────────────────────────────────── */}
          <div className="space-y-14 min-w-0">
            <section id="short" className="scroll-mt-[110px] reveal">
              <div className="bg-gradient-to-l from-primary/10 to-transparent border border-primary/20 rounded-2xl p-7 max-sm:p-5">
                <h2 className="text-[22px] font-extrabold">الجواب باختصار</h2>
                <ul className="mt-4 space-y-3 text-[15px] leading-[1.9] text-text list-disc pr-5">
                  <li>
                    <b>ما هي:</b> جوفوترة هي نظام الفوترة الوطني الإلكتروني لدائرة ضريبة الدخل
                    والمبيعات. كل فاتورة بيع تُسجَّل فيه لحظة إصدارها وتعود برمز QR.
                  </li>
                  <li>
                    <b>من الملزم:</b> كل من يبيع سلعة أو خدمة بدينار فأكثر — مسجّلاً في ضريبة
                    المبيعات أو لا — عدا فئات محددة تحت سقوف مبيعات (البقالات والسوبرماركت
                    تحت 75 ألف دينار سنوياً مثلاً).
                  </li>
                  <li>
                    <b>الكلفة:</b> التسجيل والبوابة والربط مجانية من جهة الحكومة.
                  </li>
                  <li>
                    <b>الطريقة:</b> يدوياً من البوابة للفواتير القليلة، أو كاشير مربوط يرسل
                    كل فاتورة تلقائياً.
                  </li>
                  <li>
                    <b>في كايروس:</b> الربط داخل الكاشير في كل الباقات. الفاتورة تُرسل لحظة
                    البيع وتُطبع برمز QR، والبيع لا يتوقف إذا انقطع الخط.
                  </li>
                </ul>
              </div>
            </section>

            <section id="what" className="scroll-mt-[110px] reveal">
              <h2 className={H2}>ما هي جوفوترة (نظام الفوترة الوطني)؟</h2>
              <p className={P}>
                <b className="text-text">جوفوترة</b> — وتُكتب أيضاً «جو فوترة» و
                <span dir="ltr"> JoFotara </span>— هو الاسم الشائع لنظام الفوترة الوطني
                الإلكتروني الذي تديره دائرة ضريبة الدخل والمبيعات في الأردن. قبله كانت
                الفاتورة ورقة تبقى في درج البائع. اليوم تصير سجلاً إلكترونياً يصل الدائرة
                لحظة صدوره، برقم متسلسل ورمز QR يستطيع المشتري مسحه ليتأكد أنها مسجّلة.
              </p>
              <p className={P}>
                وهي ليست ضريبة جديدة. الفاتورة كان القانون يطلبها أصلاً: المادة 23/و من
                قانون ضريبة الدخل تُلزم بإصدار فاتورة أصولية لقاء بيع أي سلعة أو تقديم أي
                خدمة في المملكة، ونظام تنظيم شؤون الفوترة والرقابة عليها رقم 34 لسنة 2019
                نظّم التفاصيل. الذي تغيّر هو الطريقة: الفاتورة لم تعد تبقى عندك وحدك.
              </p>
            </section>

            <section id="who" className="scroll-mt-[110px] reveal">
              <h2 className={H2}>من الملزم بجوفوترة ومن المستثنى؟</h2>
              <p className={P}>
                القاعدة واسعة: بائع أي سلعة أو خدمة <b className="text-text">لا تقل قيمتها عن دينار واحد</b>{" "}
                يصدر فاتورة. والدائرة تسمّي المشمولين: المنشآت والشركات والمهنيون والحرفيون
                ومقدّمو الخدمات. فالمطعم والكافيه ومحل الملابس والصالون والمكتب كلها داخلة.
              </p>
              <div className={`${CARD} mt-5`}>
                <h3 className="font-bold text-[16px] text-text">
                  «مش مسجّل بضريبة المبيعات» — هل أنا خارجها؟
                </h3>
                <p className="text-muted text-[15px] mt-2 leading-[1.9]">
                  لا. هذه أكثر نقطة يخطئ فيها أصحاب المحلات. الإلزام بالفاتورة مصدره قانون
                  ضريبة الدخل. المسجّل في ضريبة المبيعات يصدر فاتورة ضريبة مبيعات، وغير
                  المسجّل يصدر <b className="text-text">فاتورة دخل</b> بلا ضريبة. الاثنان
                  ملزمان، والفرق في نوع الفاتورة.
                </p>
              </div>

              <h3 className="font-bold text-[18px] text-text mt-8">المستثنون وسقوفهم</h3>
              <p className={P}>
                حسب ما نشرته الدائرة، هذه الأنشطة المرخّصة خارج الإلزام ما دامت تحت السقف:
              </p>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-secondary">
                <table className="w-full text-[15px] bg-surface">
                  <thead>
                    <tr className="text-right text-text">
                      <th className="px-5 py-3.5 font-bold border-b border-secondary">النشاط</th>
                      <th className="px-5 py-3.5 font-bold border-b border-secondary">السقف السنوي</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EXEMPT.map((r) => (
                      <tr key={r.who} className="align-top">
                        <td className="px-5 py-3.5 border-b border-secondary/60 text-text leading-[1.8]">{r.who}</td>
                        <td className="px-5 py-3.5 border-b border-secondary/60 text-muted leading-[1.8] num">{r.cap}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ul className="mt-5 space-y-2.5 text-[15px] text-muted leading-[1.9] list-disc pr-5">
                <li>
                  <b className="text-text">المطاعم:</b> تعليمات الفوترة تذكر «المطاعم الشعبية»
                  بين المستثنين تحت سقف 75 ألف دينار. مطعم أو كافيه بنمط آخر لا يدخل
                  الاستثناء لمجرد أن مبيعاته قليلة.
                </li>
                <li>
                  <b className="text-text">الاستثناء مربوط بالنشاط والسقف معاً</b>، وليس
                  دائماً: من تجاوز السقف صار ملزماً.
                </li>
                <li>
                  <b className="text-text">المستثنى يستطيع الانضمام طوعاً</b> — وكثيرون
                  يفعلون لأن زبائنهم من الشركات يطلبون فاتورة من النظام. فحسب ما أعلنته
                  الدائرة عن المرحلة الثانية (من 1 نيسان 2025)، المصروف لا يُقبل ضريبياً
                  عند المشتري إلا بفاتورة صادرة من النظام الوطني أو من نظام مربوط به.
                </li>
              </ul>
              <p className="text-[13px] text-muted mt-4 leading-[1.85]">
                السقوف والفئات تُعدَّل بقرارات من الدائرة. ما هنا كما قرأناه في {FACTS_SEEN}؛
                تأكد من وضع منشأتك مع الدائرة أو محاسبك.
              </p>
            </section>

            <section id="types" className="scroll-mt-[110px] reveal">
              <h2 className={H2}>أنواع الفواتير في نظام الفوترة الوطني</h2>
              <p className={P}>كل فاتورة تُصنَّف على محورين، ثم يأتي فوقهما الإشعار الدائن:</p>
              <div className="mt-6 grid sm:grid-cols-3 gap-4">
                <div className={CARD}>
                  <h3 className="font-bold text-[16px] text-text">دخل أم ضريبة مبيعات</h3>
                  <p className="text-muted text-[14px] mt-2 leading-[1.85]">
                    غير المسجّل في ضريبة المبيعات يصدر فاتورة دخل بلا أسطر ضريبة. المسجّل
                    يصدر فاتورة ضريبة مبيعات عامة (النسبة العامة 16٪، مع أصناف بنسب أخرى
                    أو معفاة)، أو خاصة لأصناف الضريبة الخاصة.
                  </p>
                </div>
                <div className={CARD}>
                  <h3 className="font-bold text-[16px] text-text">نقدي أم ذمم</h3>
                  <p className="text-muted text-[14px] mt-2 leading-[1.85]">
                    البيع المدفوع فوراً نقدي — كاش أو بطاقة أو محفظة. والبيع الآجل ذمم،
                    ويحمل اسم المشتري دائماً.
                  </p>
                </div>
                <div className={CARD}>
                  <h3 className="font-bold text-[16px] text-text">الإشعار الدائن</h3>
                  <p className="text-muted text-[14px] mt-2 leading-[1.85]">
                    فاتورة إرجاع تشير إلى فاتورة أصلية وتعكسها كلها أو جزءاً منها، ومعها
                    السبب. هي الطريق الوحيد لتصحيح فاتورة مرسلة.
                  </p>
                </div>
              </div>
            </section>

            <section id="receipt" className="scroll-mt-[110px] reveal">
              <h2 className={H2}>ماذا يجب أن تحمل الفاتورة؟</h2>
              <p className={P}>
                المادة 5 من نظام تنظيم شؤون الفوترة تحدّد أركان الفاتورة الأصولية، ومعها
                رمز QR الذي يثبت أنها مسجّلة:
              </p>
              <ul className="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {RECEIPT_FIELDS.map((f) => (
                  <li key={f} className="flex gap-3 items-start text-[15px] text-text leading-[1.85]">
                    <span className="text-green shrink-0 mt-0.5" aria-hidden="true">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <p className={P}>
                الزبون العادي الذي يدفع كاش لا يُسأل عن اسمه. وإذا زادت قيمة الفاتورة على{" "}
                <span className="num">10,000</span> دينار فعلى البائع أن يثبت استلام المشتري لها.
              </p>
            </section>

            <section id="ways" className="scroll-mt-[110px] reveal">
              <h2 className={H2}>ثلاث طرق لإصدار الفاتورة الإلكترونية</h2>
              <p className={P}>
                الثلاث قانونية. الفرق في الوقت الذي تأخذه منك كل يوم، وفي احتمال الخطأ.
              </p>
              <div className="mt-6 space-y-3">
                {WAYS.map((w) => (
                  <div key={w.name} className={CARD}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-bold text-[16px] text-text">{w.name}</h3>
                      <span className="text-[13px] font-bold text-green">{w.cost}</span>
                    </div>
                    <p className="text-muted text-[15px] mt-2 leading-[1.85]">{w.how}.</p>
                    <p className="text-[14px] mt-1.5 leading-[1.85] text-text">
                      <b>تناسب:</b> {w.fit}
                    </p>
                  </div>
                ))}
              </div>
              <div className={`${CARD} mt-4`}>
                <h3 className="font-bold text-[16px] text-text">احسبها لمحلك</h3>
                <p className="text-muted text-[15px] mt-2 leading-[1.9]">
                  محل يبيع <span className="num">80</span> فاتورة في اليوم، وإعادة كتابة
                  الواحدة على البوابة تأخذ نحو <span className="num">45</span> ثانية: هذه
                  ساعة كل يوم، أي نحو <span className="num">26</span> ساعة في الشهر — غير
                  الأخطاء التي تأتي مع كل إعادة كتابة. إن تجاوزت فواتيرك بضع عشرات في اليوم
                  فالربط هو الخيار العملي الوحيد.
                </p>
              </div>
            </section>

            <section id="register" className="scroll-mt-[110px] reveal">
              <h2 className={H2}>كيف تسجّل في جوفوترة وتستخرج بيانات الربط؟</h2>
              <p className={P}>
                الخطوات من دليل إجراءات الربط الذي تنشره الدائرة. تأخذ دقائق إن كان الرقم
                الضريبي وحساب الخدمات الإلكترونية جاهزَين:
              </p>
              <ol className="mt-6 space-y-3">
                {REGISTER_STEPS.map((s, i) => (
                  <li key={s.t} className={`${CARD} flex gap-4`}>
                    <span className="num w-8 h-8 shrink-0 rounded-full bg-primary/10 text-primary font-extrabold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-bold text-[16px] text-text">{s.t}</h3>
                      <p className="text-muted text-[15px] mt-1.5 leading-[1.85] break-words">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className={P}>
                الفرع المسجّل ضريبياً برقم مستقل يحتاج بيانات ربط خاصة به. والفروع التي
                تعمل تحت الرقم الضريبي نفسه تصدر على تسلسل مصدر الدخل المناسب لها.
              </p>
            </section>

            <section id="kairos" className="scroll-mt-[110px] reveal">
              <h2 className={H2}>جوفوترة داخل كايروس: ماذا يحدث عند كل بيعة</h2>
              <p className={P}>
                كايروس نظام نقاط بيع أردني، والربط مع نظام الفوترة الوطني جزء من
                الكاشير نفسه — لا برنامج ثانٍ ولا اشتراك منفصل. تُدخل بيانات الربط مرة
                واحدة من «إعدادات النشاط ← الفوترة الوطنية»، تضغط «اختبار الاتصال»، وبعدها:
              </p>
              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                {KAIROS_FLOW.map((c) => (
                  <div key={c.t} className={CARD}>
                    <h3 className="font-bold text-[16px] text-text">{c.t}</h3>
                    <p className="text-muted text-[14px] mt-2 leading-[1.85]">{c.d}</p>
                  </div>
                ))}
              </div>
              <p className={P}>
                الربط مشمول في <b className="text-text">كل الباقات</b>، من{" "}
                <span className="num">{BASIC.price}</span> ديناراً للسنة الأولى. وفي باقة{" "}
                {PLANS[1].title} تقرير إقرار ضريبة المبيعات: المخرجات ناقص المدخلات ومعه كل
                فاتورة وراء الرقم، جاهز لمحاسبك.{" "}
                <Link href="/#pricing" className={A}>
                  قارن الباقات
                </Link>
                .
              </p>
              <div className="bg-surface border border-[rgba(138,104,16,0.35)] rounded-2xl px-6 py-5 max-sm:px-5 mt-5">
                <h3 className="font-bold text-[16px] text-text">وما لا يفعله اليوم</h3>
                <ul className="mt-3 space-y-2 text-[14px] text-muted leading-[1.85] list-disc pr-5">
                  <li>
                    الفواتير تُرسل بتصنيف «نقدي» لكل المبيعات. اسم العميل يظهر على الفاتورة،
                    لكن تصنيف «ذمم» غير مُصدَر بعد.
                  </li>
                  <li>الفواتير محلية بالدينار — لا فواتير تصدير ولا مناطق تنموية.</li>
                  <li>
                    لا يسجّل منشأتك في البوابة بدلاً عنك: الحساب وبيانات الربط تستخرجها أنت،
                    ونحن معك على الخط خطوة بخطوة.
                  </li>
                </ul>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={waUrl(CTA_MSG)}
                  className="inline-flex items-center gap-2 bg-[var(--color-wa)] text-[var(--color-on-wa)] font-bold text-[15px] rounded-xl px-6 py-3.5 no-underline hover:opacity-90 transition-opacity"
                >
                  استفسر عن ربط جوفوترة عبر واتساب
                </a>
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 bg-surface border border-secondary text-text font-bold text-[15px] rounded-xl px-6 py-3.5 no-underline hover:border-primary/45 transition-colors"
                >
                  ابدأ تجربة مجانية {TRIAL_DAYS} يوماً
                </Link>
              </div>
            </section>

            <section id="offline" className="scroll-mt-[110px] reveal">
              <h2 className={H2}>ماذا يحدث للفاتورة إذا انقطع الإنترنت؟</h2>
              <p className={P}>
                اسأل هذا السؤال لأي مزوّد قبل أن تشتري. البوابة اليدوية تتوقف مع الخط.
                والأنظمة المربوطة نوعان: نوع يحتاج الاتصال ليُتمّ البيع، ونوع يكمل البيع
                ويرسل لاحقاً. في ذروة المساء، الفرق بينهما طابور زبائن ينتظر عودة النت.
              </p>
              <div className="mt-6 grid sm:grid-cols-3 gap-4">
                <div className={CARD}>
                  <div className="text-green text-[13px] font-bold">الخط موجود</div>
                  <p className="text-muted text-[14px] mt-2 leading-[1.85]">
                    الفاتورة تُرسل لحظة البيع ويُطبع الإيصال برمز QR.
                  </p>
                </div>
                <div className={CARD}>
                  <div className="text-green text-[13px] font-bold">الخط مقطوع</div>
                  <p className="text-muted text-[14px] mt-2 leading-[1.85]">
                    الكاشير الخفيف يكمل البيع والطباعة والمخزون، ويحفظ الفاتورة على الجهاز
                    برقمها.
                  </p>
                </div>
                <div className={CARD}>
                  <div className="text-green text-[13px] font-bold">رجع الخط</div>
                  <p className="text-muted text-[14px] mt-2 leading-[1.85]">
                    المبيعات تتزامن وتُرسل إلى جوفوترة، ورمز QR يظهر عند إعادة طباعة
                    الفاتورة من سجل الطلبات في لوحة التحكّم.
                  </p>
                </div>
              </div>
              <p className={P}>
                وإن بقيت فاتورة «قيد الإرسال» — لأن بوابة الدائرة نفسها لم تردّ مثلاً — تراها
                في سجل الطلبات مع نص الخطأ، وتعيد إرسالها بضغطة <b className="text-text">بالرقم نفسه</b>.
                لا فاتورة تضيع، ولا فاتورة تتكرّر.
              </p>
              <p className="text-[13px] text-muted mt-3 leading-[1.85]">
                هذا في الكاشير الخفيف (ويندوز وأندرويد). الكاشير
                الأونلاين خيار آخر بلا نسخة محلية، ويحتاج الإنترنت ليبيع أصلاً.
              </p>
            </section>

            <section id="returns" className="scroll-mt-[110px] reveal">
              <h2 className={H2}>المرتجع وتصحيح فاتورة مرسلة</h2>
              <p className={P}>
                الفاتورة التي قبلها النظام نهائية: لا تُحذف ولا تُعدَّل، لا في برنامجك ولا في
                البوابة. كل تصحيح طريقه إشعار دائن:
              </p>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-secondary">
                <table className="w-full text-[15px] bg-surface">
                  <thead>
                    <tr className="text-right text-text">
                      <th className="px-5 py-3.5 font-bold border-b border-secondary">الحالة</th>
                      <th className="px-5 py-3.5 font-bold border-b border-secondary">ما تفعله</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["الزبون أرجع بعض الأصناف", "إشعار دائن بالأصناف المرتجعة فقط"],
                      ["سعر أو كمية خطأ", "إشعار دائن بكامل الفاتورة، ثم فاتورة جديدة صحيحة"],
                      ["طلب أُلغي بعد الدفع", "مرتجع كامل يعكس الفاتورة"],
                    ].map(([a, b]) => (
                      <tr key={a} className="align-top">
                        <td className="px-5 py-3.5 border-b border-secondary/60 text-text leading-[1.8]">{a}</td>
                        <td className="px-5 py-3.5 border-b border-secondary/60 text-muted leading-[1.8]">{b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className={P}>
                في كايروس تعمل المرتجع من شاشة الطلب كعادتك، والنظام يُصدر الإشعار الدائن
                ويرسله: يشير إلى رقم الفاتورة الأصلية ويحمل السبب.
                ولأن الفاتورة المرسلة لا تُحذف عند الدائرة، النظام يمنع إبطالها عندك أيضاً —
                حتى لا يختلف دفترك عمّا في البوابة.
              </p>
            </section>

            <section id="penalties" className="scroll-mt-[110px] reveal">
              <h2 className={H2}>غرامات عدم الالتزام بنظام الفوترة</h2>
              <p className={P}>
                ابحث عن «غرامة الفوترة» وستجد أرقاماً متضاربة. السبب أن نظام الفوترة نفسه
                لا يفرض عقوبات؛ العقوبات في قانون ضريبة الدخل رقم 34 لسنة 2014، والمبلغ
                يختلف حسب المخالفة:
              </p>
              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <div className={CARD}>
                  <div className="text-primary text-[13px] font-bold">المادة 64</div>
                  <h3 className="font-bold text-[16px] text-text mt-1">
                    <span className="num">200</span> إلى <span className="num">500</span> دينار
                  </h3>
                  <p className="text-muted text-[14px] mt-2 leading-[1.85]">
                    ضريبة مضافة عند الامتناع عن إصدار فاتورة طلبها الزبون، أو عدم مسك
                    السجلات والمستندات. تتضاعف عند التكرار.
                  </p>
                </div>
                <div className={CARD}>
                  <div className="text-primary text-[13px] font-bold">المادة 66</div>
                  <h3 className="font-bold text-[16px] text-text mt-1">تهرّب ضريبي</h3>
                  <p className="text-muted text-[14px] mt-2 leading-[1.85]">
                    عدم إصدار فاتورة أصولية من أفعال التهرب: غرامة تعادل الفرق الضريبي،
                    ويُضاف الحبس عند التكرار.
                  </p>
                </div>
              </div>
              <p className={P}>
                والرقابة قائمة: في شباط 2026 وجّهت الدائرة إشعارات لـ
                <span className="num"> 379 </span>منشأة غير ملتزمة ومنحتها أسبوعاً لتصويب
                أوضاعها، حسب وكالة الأنباء الأردنية (بترا). وأي رقم تسمعه عن «غرامة جوفوترة»
                بلا رقم مادة، تعامل معه بحذر.
              </p>
            </section>

            <section id="mistakes" className="scroll-mt-[110px] reveal">
              <h2 className={H2}>أخطاء شائعة تكلّف المحلات</h2>
              <ol className="mt-6 space-y-3">
                {MISTAKES.map((m, i) => (
                  <li key={m.t} className={`${CARD} flex gap-4`}>
                    <span className="num w-8 h-8 shrink-0 rounded-full bg-primary/10 text-primary font-extrabold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-bold text-[16px] text-text">{m.t}</h3>
                      <p className="text-muted text-[15px] mt-1.5 leading-[1.85]">{m.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section id="faq" className="scroll-mt-[110px] reveal">
              <h2 className={H2}>أسئلة شائعة عن جوفوترة</h2>
              <div className="mt-6 space-y-3">
                {FAQ.map((item) => (
                  <details
                    key={item.q}
                    className="group bg-surface border border-secondary rounded-2xl px-6 py-5 max-sm:px-5 transition-colors hover:border-primary/30"
                  >
                    <summary className="font-bold text-[16px] cursor-pointer list-none flex items-center justify-between gap-4">
                      <h3 className="font-bold text-[16px]">{item.q}</h3>
                      <span className="text-primary text-[22px] leading-none shrink-0 transition-transform duration-250 group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="text-muted text-[15px] mt-4 leading-[1.9]">{item.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <section id="sources" className="scroll-mt-[110px] reveal">
              <h2 className={H2}>المصادر الرسمية</h2>
              <ul className="mt-5 space-y-2.5 text-[15px] leading-[1.85]">
                {SOURCES.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={A}>
                      {s.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
              <p className="text-[13px] text-muted mt-5 leading-[1.85]">
                هذا الدليل معلومات عامة من فريق كايروس وليس استشارة قانونية أو ضريبية.
                الأنظمة والسقوف تتغيّر والعقوبات تُطبَّق حسب كل حالة؛ المرجع دائماً دائرة ضريبة
                الدخل والمبيعات أو محاسبك. كايروس منتج مستقل ولا صلة له بالدائرة.
              </p>
            </section>

            {/* CTA + روابط داخلية */}
            <div className="bg-gradient-to-l from-primary/10 to-transparent border border-primary/20 rounded-2xl p-8 max-sm:p-6 reveal">
              <h2 className="text-[22px] font-extrabold">فاتورتك تصل جوفوترة وأنت تبيع</h2>
              <p className="text-muted text-[15px] mt-3 leading-[1.85]">
                جرّب كايروس {TRIAL_DAYS} يوماً على محلك، أو راسلنا لنجهّز الربط معك في يوم
                التركيب نفسه.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={waUrl(CTA_MSG)}
                  className="inline-flex items-center gap-2 bg-[var(--color-wa)] text-[var(--color-on-wa)] font-bold text-[15px] rounded-xl px-6 py-3.5 no-underline hover:opacity-90 transition-opacity"
                >
                  تحدّث معنا على واتساب
                </a>
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 bg-surface border border-secondary text-text font-bold text-[15px] rounded-xl px-6 py-3.5 no-underline hover:border-primary/45 transition-colors"
                >
                  ابدأ تجربة مجانية {TRIAL_DAYS} يوماً
                </Link>
              </div>
              <ul className="mt-6 space-y-2 text-[15px] border-t border-primary/15 pt-5">
                <li>
                  <Link href="/best-pos-jordan" className={A}>
                    أفضل نظام نقاط بيع في الأردن: كيف تختار ←
                  </Link>
                </li>
                <li>
                  <Link href="/restaurant-pos-jordan" className={A}>
                    نظام كاشير للمطاعم والكافيهات ←
                  </Link>
                </li>
                <li>
                  <Link href="/ai-assistant" className={A}>
                    المساعد الذكي: «جهّزلي أرقام إقرار ضريبة المبيعات» ←
                  </Link>
                </li>
                <li>
                  <Link href="/onboarding" className={A}>
                    ماذا يحدث يوم التركيب ←
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="h-16" />
      </main>

      <Footer />
      <WhatsAppFloat />
      <RevealObserver />
    </>
  );
}
