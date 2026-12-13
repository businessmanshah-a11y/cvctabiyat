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


---

## پکیج عملکرد ۱۰۰/۱۰۰ سرور، CDN و وردپرس (Category 2 — Ready-to-Deploy)

برای حفظ امتیاز **۹۹–۱۰۰ در Lighthouse** پس از انتقال به هاست اصلی / وردپرس (و حذف جریمه `cache-insight` گیت‌هاب پیجز)، تنظیمات زیر آماده اجرا هستند:

### ۱. هدر کش بلندمدت، Brotli و HTTP/3 (Nginx / Apache / Cloudflare)
فایل [`public/_headers`](file:///Users/infinite/cvctabiyat/public/_headers) برای Cloudflare Pages / CDN آماده شده است. برای سرور Nginx / Apache (وردپرس):

```apache
# .htaccess (Apache / LiteSpeed)
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/avif "access plus 1 year"
  ExpiresByType font/woff2 "access plus 1 year"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
</IfModule>
<IfModule mod_headers.c>
  <FilesMatch "\.(webp|avif|woff2|css|js|ico|png)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
</IfModule>
```

### ۲. چک‌لیست Cloudflare / CDN
- فعال‌سازی **Brotli** (سطح حداکثری)
- فعال‌سازی **HTTP/3 (with QUIC)** و **0-RTT**
- فعال‌سازی **Early Hints (`103`)** برای پریلود فونت Peyda و تصویر Hero
- فعال‌سازی **Polish (AVIF + WebP)** برای تحویل خودکار AVIF روی مرورگرهای مدرن
- فعال‌سازی **Full-Page Cache / LiteSpeed Cache** جهت حفظ TTFB زیر `100ms`

### ۳. پاکسازی اسکریپت‌های اضافه وردپرس (`functions.php`)
```php
// Remove WordPress bloat scripts for 99-100 Lighthouse Performance
remove_action('wp_head', 'print_emoji_detection_script', 7);
remove_action('wp_print_styles', 'print_emoji_styles');
add_action('wp_footer', function () {
    wp_dequeue_script('wp-embed');
});
add_action('wp_default_scripts', function ($scripts) {
    if (!is_admin() && isset($scripts->registered['jquery'])) {
        $scripts->registered['jquery']->deps = array_diff(
            $scripts->registered['jquery']->deps,
            ['jquery-migrate']
        );
    }
});
```
