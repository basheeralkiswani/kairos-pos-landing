"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { goUrl, TRIAL_DAYS, PRICE_FROM_YEAR, PRICE_FROM_MONTH, PLANS } from "@/lib/constants";
import { trackWhatsAppClick } from "@/components/Analytics";
import { WhatsAppIcon, CheckIcon, SparkleIcon, ReceiptIcon } from "@/components/Icons";

// الفيلم الترويجي: حزمة منفصلة تُجلب بعد التفاعل الأول، ولا تُصيَّر على الخادم.
// لو دخل في حزمة الهيرو لأخّر أثقلَ ما فوق الطية (العنوان + زر التجربة) خلف
// شيء لا يراه الزائر إلا بعد التمرير. الهيكل العظمي يحجز نفس النسبة 16:9
// فلا تقفز الصفحة عند وصوله (CLS = 0).
const HeroPromo = dynamic(() => import("@/components/promo/HeroPromo"), {
  ssr: false,
  loading: () => (
    <div
      className="w-full rounded-[clamp(16px,2vw,26px)] border border-[rgba(138,104,16,0.28)] bg-[#f5ead8]"
      style={{ aspectRatio: "1920 / 1080" }}
    />
  ),
});

export default function Hero() {
  return (
    <header className="pt-[clamp(124px,13vw,176px)] pb-[clamp(52px,7vw,96px)]">
      <div className="shell grid grid-cols-[1fr_1.08fr] gap-16 items-center max-lg:grid-cols-1 max-lg:gap-[54px]">
        {/* Text */}
        <div>
          <div className="reveal flex items-center gap-2.5 flex-wrap mb-[26px]">
            {/* الخلفية سطح فاتح لا ذهب شفاف: التظليل الذهبي بشفافية 0.08 كان
                يُعتِم العاجي فيهبط تباين النص إلى 4.41 — تحت AA بقليل.
                على السطح يصير 5.25، والحدّ الذهبي يحفظ الطابع نفسه. */}
            <div className="inline-flex items-center gap-[9px] py-2 px-4 bg-surface border border-[rgba(133,101,18,0.35)] rounded-full text-[14px] font-semibold text-primary">
              <span className="w-[7px] h-[7px] rounded-full bg-green animate-[pulse-dot_2s_infinite]" />
              نظام إدارة أعمال ذكي · صُمّم في الأردن
            </div>
            <div className="inline-flex items-center gap-2 py-2 px-4 bg-surface border border-[rgba(19,116,74,0.35)] rounded-full text-[14px] font-semibold text-text">
              <ReceiptIcon className="w-4 h-4 text-green" />
              للمطاعم والمقاهي والسوبرماركت
            </div>
          </div>

          {/* 2026-11-12 (قرار المالك) — التموضع: «نظام إدارة أعمال ذكي للمحلات والمطاعم،
              مع مساعد AI يفهم مشروعك وأرقامك». لم نعد نبيع «كاشيراً» في العنوان: الكاشير
              صار سطراً في الفقرة، والمساعد هو الوعد. الفارقان القديمان (بلا إنترنت،
              جوفوترة) باقيان في الفقرة والأرقام تحت الأزرار وقسم جوفوترة.
              ⚠️ المساعد ميزة البزنس والشاملة (ai_assistant)، والسعر المعروض تحته سعر
              الأساسية — لذلك السطر الصريح تحت السعر. لا تحذفه ما دام العنوان يَعِد بالمساعد.
              عنوان <title> لم يتغيّر (كلمات بحث). leading 1.25 حدّ العربية المشكولة. */}
          <h1 className="reveal d1 text-[clamp(36px,5.2vw,62px)] font-black leading-[1.25] tracking-[-0.5px] mb-[22px]">
            نظام ذكي يدير محلّك،
            <br />
            <span className="bg-gradient-to-l from-[#8a6810] via-[#b08010] to-[#8a6810] bg-clip-text text-transparent">
              ويفهم أرقامك.
            </span>
          </h1>

          <p className="reveal d2 text-[clamp(16px,2vw,19px)] text-muted max-w-[520px] mb-[30px]">
            نظام إدارة أعمال للمحلات والمطاعم: كاشير ومخزون ومشتريات وتقارير في مكان واحد، ومعه مساعد ذكاء اصطناعي يفهم مشروعك — تسأله بالعربي عن مبيعاتك وأرباحك فيجاوبك من أرقامك. يبيع بلا إنترنت ومربوط بجوفوترة.
          </p>

          {/* السعر فوق الطية — وضوح كامل قبل أي زر */}
          <div className="reveal d2 flex items-center gap-2.5 mb-5 text-[15px] flex-wrap">
            <span className="inline-flex items-center gap-1.5 py-[6px] px-3.5 rounded-full bg-surface border border-[rgba(138,104,16,0.35)] font-bold text-primary shadow-[0_6px_16px_-10px_rgba(138,104,16,0.5)]">
              ابدأ من <span className="num">{PRICE_FROM_YEAR}</span> د.أ / السنة
            </span>
            <span className="text-muted">
              (≈<span className="num font-bold text-text">{PRICE_FROM_MONTH}</span> د.أ شهرياً) وجرّبه مجاناً{" "}
              <span className="num font-bold text-text">{TRIAL_DAYS}</span> يوماً قبلها
            </span>
          </div>
          <p className="reveal d2 -mt-2 mb-5 text-[13px] text-muted">
            المساعد الذكي ضمن باقتَي {PLANS[1].title} و{PLANS[2].title} —{" "}
            <Link href="/ai-assistant" className="hit-44 font-bold text-primary no-underline hover:underline">
              شوف كيف يشتغل
            </Link>
          </p>

          {/* CTA — زر أساسي واحد فقط.
              قبل التعديل كان في الصفحة 7 أزرار /signup مقابل 7 أزرار واتساب
              بنفس الوزن البصري (كلاهما زر ممتلئ) — انقسام كامل في نية الزائر.
              الآن: التسجيل الذاتي زر ذهبي، وواتساب رابط نصّي بأيقونة. المسار
              المدفوع (goUrl → /thank-you) لم يتغيّر، فقط وزنه البصري. */}
          <div className="reveal d3 flex items-center gap-x-6 gap-y-3 flex-wrap mb-3">
            <Link id="heroSignup" href="/signup" className="btn-gold max-sm:w-full">
              ابدأ التجربة المجانية
              <span className="num text-[13px] font-extrabold bg-[rgba(34,27,16,0.14)] rounded-full py-0.5 px-2">{TRIAL_DAYS} يوم</span>
            </Link>
            <a
              id="heroWa"
              className="hit-44 inline-flex items-center gap-2 text-[15px] font-bold text-wa-ink no-underline hover:underline"
              href={goUrl("hero")}
              target="_blank"
              rel="noopener"
              onClick={() => trackWhatsAppClick("hero")}
            >
              <WhatsAppIcon className="w-[18px] h-[18px]" />
              أو كلّمنا على واتساب
            </a>
          </div>

          {/* Risk reversal */}
          <div className="reveal d3 flex items-center gap-x-4 gap-y-1.5 flex-wrap mb-[34px] text-[13px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <CheckIcon className="w-[15px] h-[15px] text-green" /> بدون التزام
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckIcon className="w-[15px] h-[15px] text-green" /> بدون بطاقة ائتمان
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckIcon className="w-[15px] h-[15px] text-green" /> إلغاء في أي وقت
            </span>
          </div>

          <div className="reveal d4 flex gap-[34px] flex-wrap">
            <div>
              <div className="text-[30px] font-extrabold text-text font-[var(--font-display)]">
                &lt;<span className="text-primary">3</span> ثوانٍ
              </div>
              <div className="text-[14px] text-muted mt-0.5">زمن إتمام عملية البيع</div>
            </div>
            <div>
              <div className="text-[30px] font-extrabold text-text font-[var(--font-display)]">
                <span className="text-primary">100٪</span>
              </div>
              <div className="text-[14px] text-muted mt-0.5">يعمل بدون إنترنت</div>
            </div>
            <div>
              <div className="text-[30px] font-extrabold text-text font-[var(--font-display)]">
                <span className="text-primary">24/7</span>
              </div>
              <div className="text-[14px] text-muted mt-0.5">تقارير لحظية</div>
            </div>
          </div>
        </div>

        {/* Visual */}
        <div className="reveal d2 max-lg:order-first" style={{ perspective: "1800px" }}>
          <div
            className="laptop-3d relative max-w-[720px] mx-auto animate-[floaty_6s_ease-in-out_infinite] hover:[transform:rotateX(2deg)_rotateY(-1deg)] transition-transform duration-600"
            style={{ transform: "rotateX(6deg) rotateY(-5deg)", transformStyle: "preserve-3d" }}
          >
            {/* Float tags */}
            <div className="absolute top-[-20px] left-[-22px] z-4 bg-[rgba(255,252,244,0.94)] backdrop-blur-[10px] border border-[rgba(138,104,16,0.3)] rounded-[14px] py-[11px] px-[15px] flex items-center gap-2.5 shadow-[0_18px_40px_-16px_rgba(60,45,12,0.4)] animate-[floaty2_5s_ease-in-out_infinite] max-[560px]:hidden">
              <div className="w-[34px] h-[34px] rounded-[10px] bg-[rgba(138,104,16,0.12)] flex items-center justify-center text-primary">
                <CheckIcon className="w-[18px] h-[18px]" />
              </div>
              <div>
                <div className="text-xs font-bold">واجهة حقيقية</div>
                <div className="text-[12px] text-muted">لقطة فعلية من النظام</div>
              </div>
            </div>

            <div className="absolute bottom-2 left-[-34px] z-4 bg-[rgba(255,252,244,0.94)] backdrop-blur-[10px] border border-[rgba(138,104,16,0.3)] rounded-[14px] py-[11px] px-[15px] flex items-center gap-2.5 shadow-[0_18px_40px_-16px_rgba(60,45,12,0.4)] animate-[floaty2_6s_ease-in-out_infinite_0.8s] max-[560px]:hidden">
              <div className="w-[34px] h-[34px] rounded-[10px] bg-[rgba(138,104,16,0.12)] flex items-center justify-center text-primary">
                <SparkleIcon className="w-[18px] h-[18px]" />
              </div>
              {/* كان «+18٪ مبيعات هذا الأسبوع» — رقم توضيحي يُقرأ كوعد. الآن سؤال يُطرح على المساعد. */}
              <div>
                <div className="text-xs font-bold">«كم ربحت اليوم؟»</div>
                <div className="text-[12px] text-muted">اسأل مساعدك الذكي</div>
              </div>
            </div>

            {/* Laptop */}
            <div className="laptop-lid">
              <div className="laptop-cam" />
              <div className="laptop-screen">
                <Image
                  src="/images/shots/cashier.png"
                  alt="شاشة الكاشير في Kairos POS"
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 768px) 100vw, 720px"
                />
              </div>
            </div>
            <div className="laptop-base" />
          </div>
        </div>
      </div>

      {/* الفيلم بعرض الصفحة، لا داخل عمود اللابتوب: نصوصه مؤلَّفة على مسرح
          1920 عريض، وفي العمود (≈570px) يهبط مقياسه إلى 0.30 فيصير السطر
          الإنجليزي 7px — مقروء نظرياً فقط. بعرض الحاوية يصير المقياس ≈0.62.

          العنوان والوصف هنا لا داخل HeroPromo: المكوّن يُحمَّل ديناميكياً بلا
          تصيير على الخادم، فلو كان النص بداخله لغاب عن HTML الأولي — يقفز
          للزائر بعد الترطيب، ولا تراه محرّكات البحث. */}
      <section className="shell reveal d4 mt-[clamp(46px,6vw,74px)]" aria-labelledby="promoHeading">
        <div className="mb-3.5">
          <h2 id="promoHeading" className="text-[clamp(18px,2.4vw,22px)] font-extrabold leading-tight">
            شوف النظام وهو يشتغل
          </h2>
          <p className="text-[14px] text-muted mt-1">
            عرض من داخل Kairos — كل شاشة هنا هي واجهة النظام الفعلية، لا رسم توضيحي.
          </p>
        </div>
        <HeroPromo />
      </section>
    </header>
  );
}
