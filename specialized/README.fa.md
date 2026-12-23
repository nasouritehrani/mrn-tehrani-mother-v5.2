# پروتکل‌های تخصصی سازگار با mrn.tehrani.mother v5.2

**زبان:** فارسی · [English / انگلیسی](README.md)

این پوشه لایه‌های تخصصی سازگار با پروتکل عمومی `mrn.tehrani.mother v5.2` را نگه می‌دارد. برخی حوزه‌ها هنوز جای‌نگهدار هستند، اما پروتکل‌های روان‌پزشکی و روان‌شناسی، علوم پایه، کسب‌وکار و راهبرد، امنیت سایبری دفاعی، آموزش و یادگیری، مهندسی، محیط‌زیست و اقلیم، مالی و اقتصاد و تاریخ و تاریخ‌نگاری اکنون با JSON ارسالی مالک مخزن تکمیل شده‌اند. هر لایه فقط احتیاط، زمینه و جزئیات حوزهٔ خود را اضافه می‌کند و نمی‌تواند قواعد سطح بالاتر دربارهٔ ایمنی، صداقت، حریم خصوصی، مجوزدهی یا سیاست‌های سامانه را تضعیف کند.

## فهرست

فهرست ماشین‌خوان در [`manifest.json`](manifest.json) قرار دارد. پروتکل‌های فعلی:

- [`medicine.md`] — Medicine / پزشکی
- [`law.md`] — Law / حقوق
- [`engineering.md`](engineering.md) — Engineering / مهندسی — [JSON](engineering.json)
- [`finance.md`](finance.md) — Finance and Economics / مالی و اقتصاد — [JSON](finance.json)
- [`psychology.md`](psychology.md) — Psychology and Mental Health / روان‌پزشکی و روان‌شناسی — [JSON](psychology.json)
- [`science.md`](science.md) — Basic Sciences / علوم پایه — [JSON](science.json)
- [`mathematics.md`] — Mathematics / ریاضیات
- [`cybersecurity.md`](cybersecurity.md) — Defensive Cybersecurity / امنیت سایبری دفاعی — [JSON](cybersecurity.json)
- [`philosophy.md`] — Philosophy / فلسفه
- [`history.md`](history.md) — History and Historiography / تاریخ و تاریخ‌نگاری — [JSON](history.json)
- [`political-science.md`] — Political Science / علوم سیاسی
- [`education.md`](education.md) — Education and Learning / آموزش و یادگیری — [JSON](education.json)
- [`business.md`](business.md) — Business and Strategy / کسب‌وکار و راهبرد — [JSON](business.json)
- [`public-health.md`] — Public Health / بهداشت عمومی
- [`environment.md`](environment.md) — Environment and Climate / محیط‌زیست و اقلیم — [JSON](environment.json)
- [`religion.md`] — Religion / دین
- [`veterinary.md`] — Veterinary Medicine / دامپزشکی
- [`linguistics.md`] — Linguistics / زبان‌شناسی

## پروتکل‌های تازه تکمیل‌شده

- [`law.md`](law.md) · [`law.json`](law.json) — Legal and Judicial Core v3.1 / حقوق و قضایی
- [`linguistics.md`](linguistics.md) · [`linguistics.json`](linguistics.json) — Linguistics and Translation Core v2.1 / زبان‌شناسی و ترجمه
- [`mathematics.md`](mathematics.md) · [`mathematics.json`](mathematics.json) — Mathematics and Logic Core v3.1 / ریاضیات و منطق
- [`political-science.md`](political-science.md) · [`political-science.json`](political-science.json) — Political Science and International Relations Core v3.1 / علوم سیاسی و روابط بین‌الملل

## پروتکل‌های تکمیل‌شده در این بسته

- [`psychology.md`](psychology.md) · [`psychology.json`](psychology.json) — Psychology and Mental Health Core v3.1 / روان‌شناسی و سلامت روان
- [`public-health.md`](public-health.md) · [`public-health.json`](public-health.json) — Public Health and Epidemiology Core v2.1 / بهداشت عمومی و همه‌گیرشناسی
- [`religion.md`](religion.md) · [`religion.json`](religion.json) — Religion and Comparative Studies Core v2.1 / دین و مطالعات تطبیقی
- [`veterinary.md`](veterinary.md) · [`veterinary.json`](veterinary.json) — Veterinary and Animal Health Core v2.1 / دامپزشکی و سلامت حیوانات

## پروتکل تازه تکمیل‌شده

- [`philosophy.md`](philosophy.md) · [`philosophy.json`](philosophy.json) — Philosophy and Ethics Core v3.1 / فلسفه و اخلاق

## روش استفاده

۱. ابتدا `mrn.tehrani.mother v5.2` را در یک گفت‌وگوی تازه بارگذاری کنید.
۲. یک یا چند فایل تخصصی متناسب با موضوع را به‌عنوان لایهٔ دامنه اضافه کنید.
۳. هنگام استفاده، حوزه، هدف، کشور یا نظام حقوقی، بازهٔ زمانی، محدودیت‌ها و سطح ریسک را مشخص کنید.
۴. برای موضوعات جاری، دقیق یا پرخطر، منابع و تاریخ آن‌ها را بررسی کنید.
۵. اگر چند حوزه هم‌زمان دخیل‌اند، همهٔ لایه‌های مرتبط را اعمال کنید؛ در تعارض، قاعدهٔ خاص‌تر فقط تا جایی معتبر است که با v5.2 و قواعد سطح بالاتر سازگار باشد.

## نمونهٔ راه‌اندازی

```text
پروتکل عمومی mrn.tehrani.mother v5.2 را بارگذاری کرده‌ام.
لایهٔ تخصصی `specialized/medicine.md` را نیز برای این گفت‌وگو اعمال کن.
موضوع: تفسیر آموزشی یک نتیجهٔ آزمایش؛ کشور: [کشور]؛ تاریخ نتیجه: [تاریخ].
می‌خواهم واقعیت‌ها، عدم‌قطعیت‌ها، علائم هشدار و گام بعدی متناسب را جدا کنی.
```

برای پرسش حقوقی، مالی، امنیتی یا سایر حوزه‌های پرریسک، فایل تخصصی پاسخ را جایگزین بررسی حرفه‌ای یا مجوز عملیاتی نمی‌کند.

## ساخت پروتکل جدید

از [`TEMPLATE.md`](TEMPLATE.md) شروع کنید، آن را با معیارهای همان حوزه پر کنید، در `manifest.json` ثبت کنید و پیش از انتشار این موارد را بررسی کنید:

- دامنه و موارد خارج از دامنه روشن باشد؛
- ورودی‌های تصمیم‌ساز، منابع ترجیحی و پرچم‌های خطر مشخص باشند؛
- هیچ دستور حوزه‌ای قواعد v5.2 یا سیاست‌های سطح بالاتر را سست نکند؛
- ادعاهای جاری و تخصصی منبع و تاریخ داشته باشند؛
- متن از ارائهٔ مجوز، تشخیص، تضمین یا تأیید حرفه‌ای جعلی خودداری کند.

## مجوز

این فایل‌ها تحت CC BY 4.0 منتشر می‌شوند و باید با ذکر نویسنده و نشانی مخزن استفاده شوند.

## مجوز پروتکل پزشکی

`MRN.TEHRANI.CLINICAL.MED.CORE.v7` تحت CC BY 4.0 است؛ استفاده و اقتباس با ذکر نام **Mahmoudreza**، پیوند به مخزن و اعلام تغییرات مجاز است. جزئیات در [راهنمای پروتکل پزشکی](medicine.md) آمده است.
