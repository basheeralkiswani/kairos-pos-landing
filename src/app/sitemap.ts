import type { MetadataRoute } from "next";

const BASE = "https://www.kairos-pos.com";

export default function sitemap(): MetadataRoute.Sitemap {
  // lastModified = تاريخ آخر تعديل حقيقي للصفحة (من سجل git). كان «الآن» لكل الصفحات
  // فتتجاهله محركات البحث. عند تعديل صفحة حدّث تاريخها هنا.
  return [
    { url: BASE, lastModified: "2026-12-07", changeFrequency: "weekly", priority: 1 },
    // صفحة التحميل تتغيّر مع كل نشرة إصدار، فتُفحص يومياً.
    { url: `${BASE}/download`, lastModified: "2026-12-13", changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE}/signup`, lastModified: "2026-07-25", changeFrequency: "monthly", priority: 0.9 },
    // نقطة الدخول الإنجليزية — المحتوى الإنجليزي الوحيد على الموقع، وهو ما يجعل
    // الظهور في البحث الإنجليزي ممكناً أصلاً (جوجل تحدّد اللغة من النصّ لا الوسوم).
    { url: `${BASE}/en`, lastModified: "2026-12-07", changeFrequency: "monthly", priority: 0.9 },
    // صفحات محتوى تستهدف البحث العضوي (عنقود موضوعي).
    // دليل «أفضل نظام نقاط بيع في الأردن» (2026-11-18) — رأس العنقود الموضوعي.
    { url: `${BASE}/best-pos-jordan`, lastModified: "2026-12-07", changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/en/best-pos-jordan`, lastModified: "2026-12-07", changeFrequency: "monthly", priority: 0.8 },
    // صفحة المطاعم والكافيهات (2026-11-24) — تجاوب سؤال «أحسن كاشير للمطاعم» بنداً بنداً.
    { url: `${BASE}/restaurant-pos-jordan`, lastModified: "2026-12-07", changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/jofotara`, lastModified: "2026-12-07", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/foodics-alternative`, lastModified: "2026-09-06", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/esal-alternative`, lastModified: "2026-12-03", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/posrocket-alternative`, lastModified: "2026-12-03", changeFrequency: "monthly", priority: 0.8 },
    // صفحتا ما قبل الشراء (المرحلة 0 من دراسة المنافسين، 2026-09-06).
    { url: `${BASE}/onboarding`, lastModified: "2026-09-06", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/sla`, lastModified: "2026-09-06", changeFrequency: "yearly", priority: 0.6 },
    // مطلوبة لبطاقة Google Play، وفيها رابط طلب حذف الحساب (#delete).
    { url: `${BASE}/privacy`, lastModified: "2026-11-24", changeFrequency: "yearly", priority: 0.4 },
    { url: `${BASE}/sales-channels`, lastModified: "2026-07-25", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/ai-assistant`, lastModified: "2026-11-12", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/docs`, lastModified: "2026-07-25", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/support`, lastModified: "2026-07-25", changeFrequency: "monthly", priority: 0.7 },
  ];
}
