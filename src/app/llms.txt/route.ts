import { PLANS, TRIAL_DAYS, WA_NUMBER } from "@/lib/constants";
import { SITE_URL } from "@/lib/org";

// llms.txt — ملخّص نصّي للموقع تقرؤه نماذج الذكاء الاصطناعي (llmstxt.org).
// الأسعار مشتقّة من PLANS فلا تتقادم. القاعدة نفسها كباقي الموقع: لا ندّعي إلا
// ما يعمل اليوم (الولاء للكاشير الأونلاين فقط، ولا طابور إعادة إرسال تلقائي لجوفوترة).
export const dynamic = "force-static";

export function GET() {
  const plans = PLANS.map(
    (p) => `- ${p.title} (${p.key}): ${p.price} JOD per year, renewal ${p.renewal} JOD per year. ${p.tagline}`,
  ).join("\n");

  const body = `# Kairos Space POS

> Kairos Space POS (كايروس سبيس) is a Jordanian point-of-sale system for restaurants, cafés, supermarkets and shops. It is integrated with JoFotara (Jordan's national e-invoicing system), keeps selling when the internet is down, and includes inventory, recipes, purchases and multi-branch reporting. It is software, not the café or co-working space that shares a similar name.

- Country served: Jordan. Prices are in Jordanian dinars (JOD), billed yearly.
- Free trial: ${TRIAL_DAYS} days, no commitment.
- Runs on Windows and Android. The till keeps selling, printing and tracking stock offline; sales sync when the connection returns.
- JoFotara: invoices are submitted from the till at the moment of sale and the QR code is printed on the receipt. A return on a submitted invoice issues a credit note. An invoice left pending after an outage is re-sent with one click under the same number.
- Contact (WhatsApp): +${WA_NUMBER}. Support days: Saturday to Thursday.

## Plans

${plans}

## Guides

- [الفوترة الوطنية جوفوترة: دليل كامل](${SITE_URL}/jofotara): who must issue e-invoices in Jordan, registration steps, penalties, common mistakes and FAQ, with official sources.
- [أفضل نظام نقاط بيع في الأردن](${SITE_URL}/best-pos-jordan): criteria for choosing a POS in Jordan and how Kairos answers each one, limits included.
- [Best POS system in Jordan](${SITE_URL}/en/best-pos-jordan): the same guide in English.
- [نظام كاشير للمطاعم والكافيهات](${SITE_URL}/restaurant-pos-jordan): tables, kitchen display, QR menu, recipes and delivery channels for restaurants.

## Product

- [الصفحة الرئيسية](${SITE_URL}): features, plans and FAQ in Arabic.
- [English overview](${SITE_URL}/en): the product in English.
- [المساعد الذكي](${SITE_URL}/ai-assistant): connect Claude or ChatGPT to the shop's data to ask about figures and record supplier invoices.
- [قنوات البيع](${SITE_URL}/sales-channels): per-channel prices for dine-in, takeaway and delivery apps.
- [التحميل](${SITE_URL}/download): Windows and Android downloads.

## Help

- [دليل الاستخدام](${SITE_URL}/docs): setup and daily use.
- [الدعم](${SITE_URL}/support): support FAQ.
- [التشغيل والتسليم](${SITE_URL}/onboarding): what happens after you subscribe.
- [اتفاقية مستوى الخدمة](${SITE_URL}/sla): service commitments.
- [الخصوصية](${SITE_URL}/privacy): privacy policy.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
