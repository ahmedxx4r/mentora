<p align="center"><img src="brand/nexlova-mark.png" alt="Nexlova" width="120"></p>

# Mentora — تعلّم من التجربة

Mentora منصة إرشاد (Mentorship Marketplace) في صورة نسخة أولية MVP ما زالت قيد التطوير، تربط الأشخاص الذين يواجهون مشكلة عملية بمرشدين لديهم خبرة سابقة في نفس المجال، بدل الاعتماد على محتوى نظري عام أو التخمين.

## المشكلة اللي بيحلها

عندما يتعطل شخص في قرار أو مشكلة في عمله — مثل جذب أول عملاء، أو اختيار اتجاه تقني، أو خطوة مهنية — فهو غالبًا يضيّع وقتًا طويلًا في بحث عام لا يناسب حالته. Mentora تبدأ من المشكلة الفعلية نفسها: تصف ما تواجهه، تقارن بين مرشدين ذوي خبرة ذات صلة، ثم تحجز جلسة مركزة تخرج منها بقرارات أوضح وخطوات عملية تالية.

## المميزات

- تصفح وبحث عن مرشدين حسب التصنيف: البيزنس، التكنولوجيا، التسويق، المسار المهني، التصميم، والمحتوى
- ملفات مرشدين تعرض الخبرة والتخصص والتقييم وسعر الجلسة بالكريدتس (ملفات المرشدين الحالية بيانات تجريبية Demo لعرض المنصة، وليست مرشدين حقيقيين متاحين للحجز الفعلي بعد)
- أنواع جلسات كما هو موضح في الموقع: محادثة سريعة، مكالمة ٣٠ دقيقة، أو جلسة معمقة
- محفظة كريدتس داخل الحساب (يوضح الموقع أن ١ كريدت = ٢٠ جنيهًا، والشحن يتم عبر دعم العملاء)
- حسابات مستخدمين: تسجيل ودخول ولوحة تحكم، بالإضافة إلى لوحة إدارة للمسؤول
- واجهة بالعربية والإنجليزية مع تبديل المظهر (فاتح/داكن)
- باك إند على Vercel Functions مع قاعدة بيانات Neon Postgres لحفظ الحسابات والجلسات والكريدتس وبيانات الإدارة

---

# Mentora — Learn From Experience

Mentora is a mentorship marketplace MVP that is still in development. It connects people facing a real, practical problem with mentors who have already solved a similar one, instead of relying on generic theory or guesswork.

## Problem it solves

When someone is stuck on a decision or problem in their work — getting their first customers, choosing a technical direction, or planning a career move — generic searching wastes time and rarely fits their situation. Mentora starts from the actual problem: describe what you are facing, compare mentors with relevant experience, then book a focused session and leave with clearer decisions and concrete next steps.

## Features

- Browse and search mentors by category: Business, Technology, Marketing, Career, Design, and Content
- Mentor profiles showing experience, specialty, rating, and session price in credits (current mentor profiles are demo seed data showcasing the platform, not real mentors available for actual booking yet)
- Session types as presented on the site: quick chat, standard 30-minute call, or deep-dive session
- In-account credits wallet (the site states 1 credit = 20 EGP, with recharge handled through customer support)
- User accounts: sign-up, login, and dashboard, plus an admin control panel
- Arabic/English interface with light/dark theme switching
- Backend on Vercel Functions with Neon Postgres storing accounts, sessions, credits, and admin data

---

# Mentora — Online-ready MVP

## IMPORTANT: run the site through the Node.js server
Do **not** open `login.html` directly as a `file:///...` page. Login, signup, sessions, admin authentication, and the API require the backend server.

### Windows — easiest way
1. Install Node.js 18+.
2. Double-click `start.bat`.
3. It starts the Mentora server and opens:
   `http://localhost:3000/login.html`

### Command line
```bash
npm start
```
Then open:
`http://localhost:3000/login.html`

## Authentication
- Normal users can sign up and log in through the same login page.
- The Super Admin uses the same login form; there is no Admin Panel link on the public login page.
- Admin credentials are validated by the backend, not by the public page.

## Production deployment
Run the Node.js application on a Node-compatible host and set the start command to:
```bash
npm start
```
The application listens on `PORT` when provided by the host, otherwise port `3000`.
