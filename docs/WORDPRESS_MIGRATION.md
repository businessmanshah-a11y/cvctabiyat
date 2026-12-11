# نقشه فنی انتقال وب‌سایت طبیعت‌لب به وردپرس (WordPress Migration Blueprint)

این سند مرجع مهندسی برای تبدیل نسخه استاتیک تاییدشده (Next.js Static Export) به نسخه کامل داینامیک **WordPress** است. تمام فایل‌های داده در `src/data/*.ts` از ابتدا با معماری سازگار با **Custom Post Types (CPT) + ACF Pro + Polylang/WPML** طراحی شده‌اند.

---

## ۱. نگاشت ۱-به-۱ فایل‌های داده به Custom Post Types و Taxonomies

| فایل داده فعلی (`src/data/`) | Post Type در وردپرس | Taxonomies (دسته‌بندی / وضعیت) | قالب صفحه (Template) |
| :--- | :--- | :--- | :--- |
| `challenges.ts` | `challenge` (فراخوان‌ها) | `challenge_status` (`open`/`closed`)، `sector` | `archive-challenge.php` + `single-challenge.php` |
| `portfolio.ts` | `portfolio` (پورتفولیو) | `sector`، `stage` (`Pre-Seed`/`Seed`)، `collab_type` | `archive-portfolio.php` + `single-portfolio.php` |
| `mentors.ts` | `mentor` (شبکه منتورها) | `mentor_domain` | `archive-mentor.php` |
| `insights.ts` | `post` (نوشته‌ها / بینش‌ها) | `category` (`اخبار`/`تحلیلی`/`راهنما`/`فراخوان`) + `post_tag` | `home.php` + `single.php` |
| `reports.ts` | `report` (گزارش‌های PDF) | `report_category` | `archive-report.php` + `single-report.php` |
| `events.ts` | `event` (رویدادها) | `event_status` (`upcoming`/`past`)، `event_type` | `archive-event.php` + `single-event.php` |
| `podcast.ts` | `podcast` (پادکست) | `podcast_topic` | `archive-podcast.php` |
| `careers.ts` | `career` (فرصت‌های شغلی) | `career_company`، `career_dept` | `archive-career.php` |
| `ecosystem.ts` | Options Page / CPT `asset` | `ecosystem_layer` | `page-ecosystem-map.php` |
| `committee.ts`, `startup-studio.ts`, `corporate-innovation.ts`, `innovation-prize.ts`, `international.ts` | صفحات ثابت + ACF Flexible Content | — | `page-*.php` |

---

## ۲. نگاشت فرم‌های تعاملی به Gravity Forms / WPForms

تمام فرم‌های استاتیک فعلی با کدهای پیگیری مشخص، در وردپرس به فرم‌های متصل به دیتابیس و ایمیل/پیامک تبدیل می‌شوند:

1. **`ApplyForm` (`/apply/` و `/en/apply/`):** فیلدهای مخفی برای `challenge` و `track=studio` (دریافت از Query String)، آپلود امن PDF با محدودیت ۲۰ مگابایت، چک‌باکس اجباری NDA، و تولید کد پیگیری `TL-XXXXXX`.
2. **`IntrapreneurForm` (`/corporate-innovation/`):** انتخاب واحد هلدینگ، ثبت در پنل دبیرخانه نوآوری داخلی با کد `CI-XXXXX`.
3. **`MentorsDirectory` Modal (`/mentors/`):** ارسال درخواست جلسه به ایمیل منتور و دبیرخانه با کد `MN-XXXXX`.
4. **`ReportDownloadBox` (`/reports/[slug]/`):** فرم Lead Generation — پس از ثبت ایمیل، لینک دانلود مستقیم PDF آزاد و ایمیل می‌شود.
5. **`EventRegisterForm` (`/events/[slug]/`):** ثبت‌نام رویداد، کنترل ظرفیت و صدور بلیت `EV-XXXXX`.
6. **`CareersBoard` Modal (`/careers/`):** ثبت رزومه به تفکیک شرکت (`طبیعت‌لب` یا استارتاپ پورتفولیو) با کد `CR-XXXXX`.

---

## ۳. دوزبانه‌سازی (WPML یا Polylang Pro)

- مسیرهای فارسی در ریشه (`/`) با `dir="rtl"` و مسیرهای انگلیسی زیر `/en/` با `dir="ltr"`.
- سوییچر کپسولی **`EN / فا`** در هدر به تابع `pll_the_languages()` یا `wpml_active_languages` متصل می‌شود.
- تگ‌های `hreflang="fa-IR"` و `hreflang="en"` به‌صورت خودکار برای سئوی بین‌المللی تولید می‌شوند.

---

## ۴. نقشه توسعه آینده در بستر وردپرس (مورد ۱۸ — پس از راه‌اندازی اولیه)

در صورت نیاز کارفرما پس از استقرار وردپرس، ماژول‌های زیر بدون تغییر در هویت بصری [DESIGN.md](../DESIGN.md) قابل افزودن هستند:
- **استعلام گواهینامه آنلاین رویدادها (`/certificates/{code}/`):** CPT سبک `certificate` برای استعلام دیجیتال گواهینامه شرکت‌کنندگان رویدادها و هکاتون‌ها (مشابه گلرنگ ونچرز).
- **آکادمی و کارگاه‌های آنلاین:** اتصال به افزونه LearnDash یا Tutor LMS با پوسته اختصاصی منطبق با توکن‌های رنگ و تایپوگرافی `DESIGN.md`.

---

## ۵. حفظ کیفیت طراحی، موشن و سرعت در پوسته اختصاصی وردپرس

- **پوسته (Theme):** ساخت Custom Theme سبک (بدون صفحه‌ساز سنگین مثل Elementor؛ استفاده از Tailwind CSS + ACF Blocks) تا امتیاز Core Web Vitals و سرعت صفحه اصلی کاملاً حفظ شود.
- **موشن:** انتقال مستقیم منطق `MotionProvider` (فقط ~۸۰ خط Vanilla JS با `IntersectionObserver`) به فایل `assets/js/motion.js` پوسته وردپرس.
- **تصاویر:** حفظ فرمت **WebP** و سایزهای واکنش‌گرا (`640w`, `960w`, `full`) با `srcset` استاندارد وردپرس.
