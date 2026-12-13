// لوجو 2026 مفصول لقطعتين (الرمز + «Kairos/كايروس») بدل الملف الأفقي الكامل:
// بالأفقي الاسم ~30% من ارتفاع اللوجو فبيطلع صغير بالشريط (طلب المالك 2026-12-13).
// الملفان نسخ من kairos-horizontal-color-light.svg بـviewBox مقصوص فقط — أشكال المصمم نفسها.
/* eslint-disable @next/next/no-img-element */
export default function BrandLockup({
  markClass,
  wordClass,
  gapClass = "gap-2.5",
}: {
  markClass: string;
  wordClass: string;
  gapClass?: string;
}) {
  return (
    <span dir="ltr" className={`inline-flex items-center ${gapClass}`}>
      <img src="/brand/kairos-mark-color-light.svg" alt="" aria-hidden width={56} height={50} className={`w-auto ${markClass}`} />
      <img src="/brand/kairos-wordmark-color-light.svg" alt="Kairos — كايروس" width={100} height={34} className={`w-auto ${wordClass}`} />
    </span>
  );
}
