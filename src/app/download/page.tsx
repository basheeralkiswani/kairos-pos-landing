import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import RevealObserver from "@/components/RevealObserver";
import {
  DOWNLOAD_APK,
  DOWNLOAD_CASHIER_APK,
  DOWNLOAD_KDS_APK,
  DOWNLOAD_THIN_APK,
  PLAY_STORE_THIN,
  DOWNLOAD_ONLINE_EXE,
  DOWNLOAD_ONLINE_APK,
  ONLINE_UPDATES_MANIFEST,
  ONLINE_FALLBACK_VERSION,
  THIN_APK_VERSION,
  CASHIER_MIN_POS_VERSION,
  DOWNLOAD_EXE,
  FALLBACK_VERSION,
  UPDATES_MANIFEST,
  WAITER_MIN_POS_VERSION,
  TRIAL_DAYS,
  waUrl,
  WA_MESSAGES,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "تحميل النظام | Kairos Space POS",
  description:
    `حمّل كاشير كايروس لويندوز وأندرويد، وتطبيقات الويتر وكاشير التابلت — روابط مباشرة، وتجربة مجانية ${TRIAL_DAYS} يوماً على لوحة كايروس.`,
  alternates: { canonical: "/download" },
};

// الإصدار يُقرأ من نفس القناة التي تُحدّث أجهزة العملاء، فلا يتقادم الرقم هنا
// عند نشر نسخة جديدة. يُعاد التحقق كل ساعة، وأي تعذّر يسقط للاحتياطي بصمت.
export const revalidate = 3600;

async function liveVersion(
  manifest: string = UPDATES_MANIFEST,
  fallback: string = FALLBACK_VERSION,
): Promise<string> {
  try {
    const res = await fetch(manifest, { next: { revalidate } });
    if (!res.ok) return fallback;
    const match = (await res.text()).match(/^version:\s*(.+)$/m);
    return match?.[1]?.trim() || fallback;
  } catch {
    return fallback;
  }
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-surface border border-secondary rounded-2xl p-7 reveal">{children}</div>
  );
}

export default async function DownloadPage() {
  const [version, onlineVersion] = await Promise.all([
    liveVersion(),
    liveVersion(ONLINE_UPDATES_MANIFEST, ONLINE_FALLBACK_VERSION),
  ]);

  return (
    <>
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="glow w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(212,175,55,0.16),transparent_70%)] -top-[180px] -right-[120px] absolute" />
        <div className="glow w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(96,165,250,0.08),transparent_70%)] top-[50%] -left-[160px] absolute" />
      </div>

      <Navbar />

      <main className="max-w-[1240px] mx-auto px-7 relative z-1 pt-[130px]">
        <header className="text-center max-w-[720px] mx-auto reveal">
          <span className="inline-block text-[13px] font-bold text-primary border border-primary/30 bg-primary/8 rounded-full py-1.5 px-4">
            الإصدار <span className="num">{version}</span>
          </span>
          <h1 className="text-[clamp(30px,5vw,46px)] font-extrabold leading-[1.25] mt-5">
            حمّل <b className="text-primary">Kairos Space POS</b>
          </h1>
          <p className="text-muted text-[17px] mt-4">
            التحميل مباشر. ثبّت الكاشير واربطه بحساب متجرك على لوحة كايروس، وابدأ تجربة
            مجانية <span className="num">{TRIAL_DAYS}</span> يوماً — وبعد التثبيت يحدّث نفسه
            تلقائياً، فلن تحتاج العودة لهذه الصفحة.
          </p>
        </header>

        {/* ── بطاقتا التحميل ─────────────────────────────────────────── */}
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          <Card>
            <div className="text-primary text-[13px] font-bold">الكاشير · ويندوز</div>
            <h2 className="text-[24px] font-extrabold mt-2">كاشير كايروس</h2>
            <p className="text-muted text-[15px] mt-3 leading-[1.75]">
              شاشة البيع والطباعة على جهاز الكاشير: يبيع ويطبع بلا إنترنت، ويرفع
              مبيعاته إلى لوحة كايروس أوّل ما يعود الاتصال. الإدارة كلّها — المنتجات
              والأسعار والمخزون والتقارير — من اللوحة على أي متصفّح.
            </p>
            <a
              href={DOWNLOAD_EXE}
              className="mt-6 flex items-center justify-center bg-gradient-to-l from-[#e3c14f] to-[#c49b25] text-[#221b10] py-4 px-6 rounded-xl font-bold text-[16px] no-underline transition-all duration-250 shadow-[0_6px_20px_-6px_rgba(212,175,55,0.5)] hover:brightness-105 hover:-translate-y-0.5"
            >
              تحميل لويندوز · <span className="num mx-1.5">85</span> ميجابايت
            </a>
            <dl className="mt-6 pt-5 border-t border-white/6 text-[14px] space-y-2.5">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">نظام التشغيل</dt>
                <dd className="font-medium">ويندوز <span className="num">10</span> أو <span className="num">11</span> (<span className="num">64</span>-bit)</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">الذاكرة</dt>
                <dd className="font-medium"><span className="num">4</span> جيجابايت فأكثر</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">المساحة</dt>
                <dd className="font-medium"><span className="num">500</span> ميجابايت</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">يتطلّب</dt>
                <dd className="font-medium">حساب على لوحة كايروس</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">الإصدار</dt>
                <dd className="font-medium num">{version}</dd>
              </div>
            </dl>
          </Card>

          <Card>
            <div className="text-blue text-[13px] font-bold">للنادل · أندرويد</div>
            <h2 className="text-[24px] font-extrabold mt-2">تطبيق الويتر</h2>
            <p className="text-muted text-[15px] mt-3 leading-[1.75]">
              يأخذ النادل الطلب من الطاولة مباشرةً فيصل مطبوعاً إلى المطبخ. التطبيق يتصل
              بجهاز الكاشير على نفس شبكة الواي فاي — لا يحتاج إنترنت ولا حساباً منفصلاً.
            </p>
            <a
              href={DOWNLOAD_APK}
              className="mt-6 flex items-center justify-center bg-surface-2 border border-secondary text-text py-4 px-6 rounded-xl font-bold text-[16px] no-underline transition-all duration-250 hover:border-primary/50 hover:-translate-y-0.5"
            >
              تحميل APK · <span className="num mx-1.5">3</span> ميجابايت
            </a>
            <dl className="mt-6 pt-5 border-t border-white/6 text-[14px] space-y-2.5">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">نظام التشغيل</dt>
                <dd className="font-medium">أندرويد <span className="num">7</span> فأحدث</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">يتطلّب</dt>
                <dd className="font-medium">
                  الكاشير على <span className="num">{WAITER_MIN_POS_VERSION}</span> فأحدث
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">الشبكة</dt>
                <dd className="font-medium">نفس شبكة جهاز الكاشير</dd>
              </div>
            </dl>
          </Card>

          <Card>
            <div className="text-blue text-[13px] font-bold">للمطبخ · أندرويد</div>
            <h2 className="text-[24px] font-extrabold mt-2">شاشة المطبخ (KDS)</h2>
            <p className="text-muted text-[15px] mt-3 leading-[1.75]">
              تابلت في المطبخ يعرض الطلبات لحظة وصولها من الكاشير أو الويتر مع ملاحظات كل صنف،
              والطبّاخ يضغط «ابدأ» ثم «جاهز» فيُنبَّه الكاشير. يتصل بجهاز الكاشير على نفس شبكة
              الواي فاي — لا يحتاج إنترنت.
            </p>
            <a
              href={DOWNLOAD_KDS_APK}
              className="mt-6 flex items-center justify-center bg-surface-2 border border-secondary text-text py-4 px-6 rounded-xl font-bold text-[16px] no-underline transition-all duration-250 hover:border-primary/50 hover:-translate-y-0.5"
            >
              تحميل APK · <span className="num mx-1.5">3</span> ميجابايت
            </a>
            <dl className="mt-6 pt-5 border-t border-white/6 text-[14px] space-y-2.5">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">نظام التشغيل</dt>
                <dd className="font-medium">أندرويد <span className="num">7</span> فأحدث</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">يتطلّب</dt>
                <dd className="font-medium">
                  الكاشير الخفيف <span className="num">2.2.0</span> / أندرويد <span className="num">0.3.3</span> فأحدث، وتفعيل «شاشة المطبخ» من الإدارة
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">الشبكة</dt>
                <dd className="font-medium">نفس شبكة جهاز الكاشير</dd>
              </div>
            </dl>
          </Card>

          <Card>
            <div className="text-blue text-[13px] font-bold">كاشير ثانٍ · أندرويد</div>
            <h2 className="text-[24px] font-extrabold mt-2">كاشير كايروس — تابلت</h2>
            <p className="text-muted text-[15px] mt-3 leading-[1.75]">
              حوّل أي تابلت أندرويد إلى نقطة بيع ثانية بشاشة الكاشير الكاملة — نفس
              المنتجات ونفس الوردية ونفس التقارير. يقترن مرة واحدة برمز من جهاز
              الكاشير الرئيسي، ويعمل على شبكة المحل بلا إنترنت.
            </p>
            <a
              href={DOWNLOAD_CASHIER_APK}
              className="mt-6 flex items-center justify-center bg-surface-2 border border-secondary text-text py-4 px-6 rounded-xl font-bold text-[16px] no-underline transition-all duration-250 hover:border-primary/50 hover:-translate-y-0.5"
            >
              تحميل APK · <span className="num mx-1.5">3</span> ميجابايت
            </a>
            <dl className="mt-6 pt-5 border-t border-white/6 text-[14px] space-y-2.5">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">نظام التشغيل</dt>
                <dd className="font-medium">أندرويد <span className="num">7</span> فأحدث</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">يتطلّب</dt>
                <dd className="font-medium">
                  الكاشير على <span className="num">{CASHIER_MIN_POS_VERSION}</span> فأحدث
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">الشبكة</dt>
                <dd className="font-medium">نفس شبكة جهاز الكاشير الرئيسي</dd>
              </div>
            </dl>
          </Card>

          <Card>
            <div className="flex items-center gap-2">
              <span className="text-blue text-[13px] font-bold">تِلّ مستقلّ · أندرويد</span>
              <span className="text-[11px] font-bold text-primary border border-primary/40 rounded-full px-2 py-0.5">
                نسخة مبكّرة
              </span>
            </div>
            <h2 className="text-[24px] font-extrabold mt-2">كاشير كايروس الخفيف</h2>
            <p className="text-muted text-[15px] mt-3 leading-[1.75]">
              تِلّ قائم بذاته لا يحتاج جهاز كاشير آخر: يبيع ويطبع بلا إنترنت، ويزامن
              مبيعاته مع لوحة كايروس السحابية أوّل ما يعود الاتصال. الإدارة كلّها —
              المنتجات والأسعار والتقارير — من اللوحة على المتصفّح.
            </p>
            <a
              href={PLAY_STORE_THIN}
              target="_blank"
              rel="noopener"
              className="mt-6 flex items-center justify-center gap-3 bg-black border border-white/25 text-white py-3 px-6 rounded-xl no-underline transition-all duration-250 hover:border-white/50 hover:-translate-y-0.5"
            >
              <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0" aria-hidden="true">
                <path fill="#00C3FF" d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92z" />
                <path fill="#00E676" d="M5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z" />
                <path fill="#FFD400" d="M17.698 9.509l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491z" />
                <path fill="#FF3A44" d="M14.499 12.707l2.302 2.302-10.937 6.333 8.635-8.635z" />
              </svg>
              <span className="flex flex-col items-start leading-tight">
                <span className="text-[12px] text-white/80">حمّله من</span>
                <span className="text-[19px] font-bold" dir="ltr">Google Play</span>
              </span>
            </a>
            <a
              href={DOWNLOAD_THIN_APK}
              className="mt-3 block text-center text-muted text-[14px] font-medium no-underline hover:text-primary"
            >
              أو حمّل ملف APK مباشرةً · <span className="num">28</span> ميجابايت
            </a>
            <dl className="mt-6 pt-5 border-t border-white/6 text-[14px] space-y-2.5">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">نظام التشغيل</dt>
                <dd className="font-medium">أندرويد <span className="num">7</span> فأحدث</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">المعالج</dt>
                <dd className="font-medium">
                  <span className="num">64</span>-بت (arm64) فقط
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">يتطلّب</dt>
                <dd className="font-medium">حساب على لوحة كايروس</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">الطابعة</dt>
                <dd className="font-medium">حرارية عبر واي فاي أو بلوتوث</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">الإصدار</dt>
                <dd className="font-medium"><span className="num">{THIN_APK_VERSION}</span></dd>
              </div>
            </dl>
            {/* Play هو الطريق الأساسي منذ 2026-12-13. نسخة الـAPK موقّعة بمفتاح غير
                مفتاح Play، فلا تتحدّث منه — يقال ذلك صراحةً لمن ثبّتها سابقاً. */}
            <p className="text-muted text-[13px] mt-5 leading-[1.7]">
              من Google Play يتحدّث التطبيق تلقائياً. إن كانت عندك نسخة APK مثبّتة من
              قبل: زامن المبيعات وأغلق الوردية، احذفها، ثم ثبّت من Google Play واربط
              بحساب المتجر من جديد.
            </p>
          </Card>

          <Card>
            <div className="flex items-center gap-2">
              <span className="text-blue text-[13px] font-bold">تِلّ أونلاين · ويندوز وأندرويد</span>
              <span className="text-[11px] font-bold text-primary border border-primary/40 rounded-full px-2 py-0.5">
                يحتاج تفعيلاً
              </span>
            </div>
            <h2 className="text-[24px] font-extrabold mt-2">كاشير كايروس الأونلاين</h2>
            <p className="text-muted text-[15px] mt-3 leading-[1.75]">
              نفس شاشة الكاشير، بلا أي قاعدة بيانات على الجهاز: يبيع مباشرةً على لوحة
              كايروس السحابية. لأنه لا يحتفظ بنسخة ثانية من البيانات، لا توجد فيه مزامنة
              من الأساس — لا تأخير ولا تعارض ولا فاتورة تنتظر الرفع. مقابل ذلك: يحتاج
              اتصالاً مستقرّاً، وزرّ الدفع يتعطّل عند انقطاعه.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              <a
                href={DOWNLOAD_ONLINE_EXE}
                className="flex items-center justify-center bg-primary text-background py-4 px-4 rounded-xl font-bold text-[15px] no-underline transition-all duration-250 hover:-translate-y-0.5"
              >
                ويندوز · <span className="num mx-1.5">87</span> ميجابايت
              </a>
              <a
                href={DOWNLOAD_ONLINE_APK}
                className="flex items-center justify-center bg-surface-2 border border-secondary text-text py-4 px-4 rounded-xl font-bold text-[15px] no-underline transition-all duration-250 hover:border-primary/50 hover:-translate-y-0.5"
              >
                أندرويد APK · <span className="num mx-1.5">3</span> ميجابايت
              </a>
            </div>
            <dl className="mt-6 pt-5 border-t border-white/6 text-[14px] space-y-2.5">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">الأجهزة</dt>
                <dd className="font-medium">ويندوز <span className="num">10</span> فأحدث · أندرويد <span className="num">7</span> فأحدث</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">الاتصال</dt>
                <dd className="font-medium">إنترنت دائم (لا يبيع بلا اتصال)</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">الطابعة</dt>
                <dd className="font-medium">حرارية عبر واي فاي أو بلوتوث</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">يتطلّب</dt>
                <dd className="font-medium">حساب على لوحة كايروس + تفعيل الميزة</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">الإصدار</dt>
                <dd className="font-medium num">{onlineVersion}</dd>
              </div>
            </dl>
            {/* الرابطان مباشران منذ 2026-11-19 (قرار المالك)، لكن الميزة ما زالت
                تُفعَّل لكل محلّ على حدة — فيقال ذلك صراحةً بجانب الزرّين. */}
            <p className="text-muted text-[13px] mt-5 leading-[1.7]">
              الميزة تُفعَّل لكل محلّ على حدة، فالتطبيق لا يعمل قبل تفعيلها على حسابك —{" "}
              <a href={waUrl(WA_MESSAGES.online)} className="text-primary font-bold">
                اطلب التفعيل
              </a>
              . نسخة الأندرويد تُثبَّت يدوياً خارج Google Play. إن كان خطّك ينقطع أحياناً،
              الكاشير الخفيف أعلاه هو الخيار الأنسب.
            </p>
          </Card>
        </div>

        {/* ── تحذير ويندوز عند التثبيت ───────────────────────────────── */}
        <section className="mt-14 reveal">
          <div className="bg-surface border border-primary/25 rounded-2xl p-7">
            <h2 className="text-[21px] font-extrabold">
              إذا ظهرت لك رسالة «<span className="text-primary">Windows protected your PC</span>»
            </h2>
            <p className="text-muted text-[15px] mt-3 leading-[1.85]">
              هذه رسالة اعتيادية يعرضها ويندوز لأي برنامج جديد لم يُحمَّل بعد آلاف المرات —
              وليست تحذيراً من فيروس. الملف يُقدَّم من خوادمنا مباشرةً ولا يمرّ بأي وسيط.
              لمتابعة التثبيت:
            </p>
            <ol className="mt-5 space-y-3 text-[15px]">
              {[
                "اضغط «More info» أو «مزيد من المعلومات» في الرسالة.",
                "اضغط «Run anyway» أو «تشغيل على أي حال».",
                "أكمل خطوات التثبيت المعتادة — لن تتكرّر الرسالة بعدها.",
              ].map((step, i) => (
                <li key={i} className="flex gap-3.5 items-start">
                  <span className="num shrink-0 w-7 h-7 rounded-lg bg-primary/12 text-primary font-bold flex items-center justify-center text-[14px]">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
            <p className="text-[14px] text-[#71717a] mt-6 pt-5 border-t border-white/6 leading-[1.8]">
              نعمل حالياً على استخراج شهادة توقيع رقمية تُزيل هذه الرسالة نهائياً. إن كنت
              تفضّل التأكد قبل التثبيت، راسلنا على واتساب ونثبّته معك خطوة بخطوة.
            </p>
          </div>
        </section>

        {/* ── بعد التثبيت ────────────────────────────────────────────── */}
        <section className="mt-14 reveal">
          <h2 className="text-[26px] font-extrabold text-center">بعد التثبيت بثلاث خطوات</h2>
          <div className="grid md:grid-cols-3 gap-5 mt-8">
            {[
              {
                n: "1",
                t: "شغّل البرنامج",
                d: "سيفتح على شاشة التفعيل. اختر «تفعيل سحابي» وأدخل بريد المالك وكلمة السر اللذين نرسلهما لك عند الاشتراك.",
              },
              {
                n: "2",
                t: "أدخل بيانات نشاطك",
                d: "اسم المحل والضريبة وشكل الفاتورة، ثم أضف منتجاتك يدوياً أو استوردها دفعة واحدة من ملف Excel.",
              },
              {
                n: "3",
                t: "ابدأ البيع",
                d: "افتح اليومية ثم الوردية، وابدأ. التحديثات تصلك تلقائياً وتُثبَّت عند إغلاق البرنامج.",
              },
            ].map((s) => (
              <div key={s.n} className="bg-surface border border-secondary rounded-2xl p-6">
                <span className="num inline-flex w-9 h-9 rounded-xl bg-primary/12 text-primary font-extrabold items-center justify-center text-[17px]">
                  {s.n}
                </span>
                <h3 className="font-bold text-[18px] mt-4">{s.t}</h3>
                <p className="text-muted text-[15px] mt-2.5 leading-[1.8]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/docs" className="text-primary no-underline font-bold text-[15px] hover:underline">
              اقرأ دليل الاستخدام الكامل ←
            </Link>
          </div>
        </section>

        {/* ── مساعدة ─────────────────────────────────────────────────── */}
        <section className="mt-14 mb-4 reveal">
          <div className="bg-gradient-to-l from-primary/10 to-transparent border border-primary/20 rounded-2xl p-8 text-center">
            <h2 className="text-[22px] font-extrabold">واجهتك مشكلة في التحميل أو التثبيت؟</h2>
            <p className="text-muted text-[15px] mt-3">
              راسلنا على واتساب ونساعدك فوراً — أو ثبّتناه لك عن بُعد.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap mt-6">
              <a
                href={waUrl(WA_MESSAGES.download)}
                className="bg-gradient-to-l from-[#e3c14f] to-[#c49b25] text-[#221b10] py-3.5 px-7 rounded-xl font-bold text-[15px] no-underline transition-all duration-250 hover:brightness-105 hover:-translate-y-0.5"
              >
                تواصل عبر واتساب
              </a>
              <Link
                href="/support"
                className="border border-secondary text-text py-3.5 px-7 rounded-xl font-bold text-[15px] no-underline transition-all duration-250 hover:border-primary/50"
              >
                صفحة الدعم الفني
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
      <RevealObserver />
    </>
  );
}
