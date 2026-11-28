# استودیو حسین نفریه — وب‌سایت ایستا

## انتشار روی GitHub Pages
1. یک مخزن جدید بسازید و محتوای این پوشه را در ریشه آن آپلود کنید.
2. Settings ← Pages ← Source: Deploy from a branch ← main / root.
3. در همه فایل‌ها `YOUR-USERNAME` و `YOUR-REPO` را جایگزین کنید (جستجوی سراسری در ویرایشگر)، به‌خصوص تگ canonical، JSON-LD، `robots.txt`، `sitemap.xml`، `admin/config.yml` و `assets/js/site.js`.
4. در `assets/js/site.js` شماره واتساپ و ایمیل را وارد کنید. در JSON-LD هر صفحه شماره تلفن و آدرس واقعی را بگذارید.

## پنل مدیریت (Decap CMS)
آدرس: `/admin/`. ورود با بک‌اند GitHub روی GitHub Pages به یک OAuth proxy نیاز دارد (مثلاً یک Cloudflare Worker یا سرویس رایگان مشابه). بعد از راه‌اندازی، آدرس آن را در `base_url` فایل `admin/config.yml` بگذارید. مقالات در `content/blog` ذخیره و در `blog.html` نمایش داده می‌شوند. فایل نمونه را پاک کنید.

## ویدیوهای آپارات
در `portfolio.html` مقدار `data-aparat="HASH_1"` را با کد ویدیو (بخش آخر لینک آپارات) عوض کنید.

## تصاویر
فایل `IMAGES-GUIDE.md` را ببینید.
