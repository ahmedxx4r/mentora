/* Mentora — language layer (English / Arabic)
   Loaded in <head> on every page. Sets lang/dir before first paint,
   exposes LANG, AR (dictionary) and t(). Edit Arabic text in the AR object below. */
(function () {
  var d = document.documentElement, lang = '';
  try { lang = localStorage.getItem('lang') || ''; } catch (e) {}
  if (lang !== 'ar' && lang !== 'en') {
    lang = ((navigator.language || '').toLowerCase().indexOf('ar') === 0) ? 'ar' : 'en';
  }
  window.LANG = lang;
  d.setAttribute('lang', lang);
  d.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

  var AR = window.AR = {
    /* ---- page titles ---- */
    "Mentora — Learn From Experience": "Mentora — تعلّم من التجربة",
    "Credits — Mentora": "الرصيد — Mentora",
    "Dashboard — Mentora": "لوحة التحكم — Mentora",
    "Log in — Mentora": "تسجيل الدخول — Mentora",
    "Join Mentora — Mentora": "انضم إلى Mentora",
    "Mentor Profile — Mentora": "ملف المرشد — Mentora",
    "Find Mentors — Mentora": "ابحث عن مرشد — Mentora",
    " — Mentora": " — Mentora",

    /* ---- navigation / common ---- */
    "Find Mentors": "ابحث عن مرشد",
    "How it works": "كيف يعمل",
    "Categories": "التصنيفات",
    "Log in": "تسجيل الدخول",
    "Get started": "ابدأ الآن",
    "Dashboard": "لوحة التحكم",
    "credits": "كريدت",
    "cr": "كريدت",
    "→": "←",
    "Switch to dark mode": "الوضع الداكن",
    "Switch to light mode": "الوضع الفاتح",
    "Switch language": "تغيير اللغة",
    "Contact support": "تواصل مع الدعم",
    "Support": "الدعم",
    "Chat with support on WhatsApp": "تواصل مع الدعم عبر واتساب",
    "All rights reserved": "جميع الحقوق محفوظة",

    /* ---- home ---- */
    "REAL EXPERIENCE. REAL ANSWERS.": "خبرة حقيقية. إجابات حقيقية.",
    "Get unstuck with someone who's": "اخرج من تعثّرك مع شخص",
    "already done it.": "سبق وأن خاض التجربة.",
    "Connect with experienced people who can help you solve real problems, make better decisions, and move faster.": "تواصل مع أشخاص ذوي خبرة يساعدونك على حل مشكلاتك الحقيقية واتخاذ قرارات أفضل والتقدّم بشكل أسرع.",
    "What are you trying to solve?": "ما المشكلة التي تحاول حلّها؟",
    "Find a mentor": "ابحث عن مرشد",
    "● 2,400+ mentors": "● أكثر من 2,400 مرشد",
    "● 18k+ sessions": "● أكثر من 18 ألف جلسة",
    "● 4.9 average rating": "● متوسط التقييم 4.9",
    "⚡ Fast matching": "⚡ ترشيح سريع",
    "YOUR PROBLEM": "مشكلتك",
    "“I have a product, but I don't know how to get my first 100 customers.”": "«لدي منتج، لكنني لا أعرف كيف أحصل على أول 100 عميل.»",
    "Best matches for you": "أفضل الترشيحات لك",
    "Ahmed Hassan": "أحمد حسن",
    "Mona Nabil": "منى نبيل",
    "AH": "أح",
    "MN": "من",
    "Growth & E-commerce": "النمو والتجارة الإلكترونية",
    "Marketing Strategy": "استراتيجية التسويق",
    "EXPLORE": "استكشف",
    "Experience for every challenge.": "خبرة لكل تحدٍّ.",
    "View all →": "عرض الكل ←",
    "Business": "الأعمال",
    "Start, grow & scale": "ابدأ وانمُ وتوسّع",
    "Technology": "التكنولوجيا",
    "Build & ship products": "ابنِ منتجاتك وأطلقها",
    "Marketing": "التسويق",
    "Reach more customers": "صل إلى عملاء أكثر",
    "Career": "المسار المهني",
    "Navigate your next move": "اختر خطوتك التالية",
    "Design": "التصميم",
    "Create better experiences": "اصنع تجارب أفضل",
    "Content": "المحتوى",
    "Build an audience": "ابنِ جمهورك",
    "TOP MENTORS": "أفضل المرشدين",
    "People who've actually done it.": "أشخاص خاضوا التجربة فعلًا.",
    "Explore mentors →": "استكشف المرشدين ←",
    "HOW IT WORKS": "كيف يعمل",
    "Skip the theory. Get the shortcut.": "تجاوز النظريات. خذ الطريق المختصر.",
    "Tell us your problem": "أخبرنا بمشكلتك",
    "Describe what you're stuck on. No complicated forms.": "صف ما تتعثر فيه. بلا نماذج معقدة.",
    "Find the right experience": "اعثر على الخبرة المناسبة",
    "Compare mentors by experience, specialty, reviews and price.": "قارن بين المرشدين حسب الخبرة والتخصص والتقييمات والسعر.",
    "Talk. Solve. Move.": "تحدّث. احلل. انطلق.",
    "Book a chat or call and leave with a clear next step.": "احجز محادثة أو مكالمة واخرج بخطوة تالية واضحة.",
    "HAVE EXPERIENCE?": "لديك خبرة؟",
    "Your experience can save someone years.": "خبرتك قد توفّر على شخص سنوات.",
    "Become a mentor and turn what you've learned into impact.": "كن مرشدًا وحوّل ما تعلّمته إلى أثر حقيقي.",
    "Become a mentor →": "كن مرشدًا ←",
    "Real experience, on demand.": "خبرة حقيقية عند الطلب.",
    "Platform": "المنصة",
    "Find mentors": "ابحث عن مرشدين",
    "Join Mentora": "انضم إلى Mentora",
    "Company": "الشركة",
    "About": "من نحن",

    /* ---- mentors list ---- */
    "MENTOR MARKETPLACE": "سوق المرشدين",
    "Find someone who's been there.": "اعثر على من سبق له أن مرّ بما تمرّ به.",
    "Search by expertise, industry, or the problem you're trying to solve.": "ابحث حسب الخبرة أو المجال أو المشكلة التي تحاول حلّها.",
    "Search mentors, skills, industries...": "ابحث عن مرشدين أو مهارات أو مجالات...",
    "All categories": "كل التصنيفات",
    "Recommended": "المقترحون",
    "Highest rated": "الأعلى تقييمًا",
    "Lowest price": "الأقل سعرًا",
    "Highest price": "الأعلى سعرًا",
    "No mentors found": "لم يتم العثور على مرشدين",
    "Try another search or category.": "جرّب بحثًا أو تصنيفًا آخر.",

    /* ---- mentor cards / profile ---- */
    "✓ Verified experience": "✓ خبرة موثّقة",
    "reviews": "تقييم",
    "sessions": "جلسة",
    "credits / session": "كريدت / جلسة",
    "View profile": "عرض الملف",
    "Experience": "الخبرات",
    "What I can help with": "مجالات مساعدتي",
    "Reviews": "التقييمات",
    "“Practical, direct and incredibly useful.”": "«عملي ومباشر ومفيد للغاية.»",
    "— Recent mentee": "— مستفيد حديث",
    "Book a session": "احجز جلسة",
    "Choose how you want to connect.": "اختر طريقة التواصل المناسبة لك.",
    "Quick chat": "محادثة سريعة",
    "15 minutes · Text": "15 دقيقة · نصية",
    "Strategy call": "مكالمة استراتيجية",
    "30 minutes · Video call": "30 دقيقة · مكالمة فيديو",
    "Deep dive": "جلسة معمّقة",
    "60 minutes · Video call": "60 دقيقة · مكالمة فيديو",
    "Credits are held until the session is completed.": "يُحتجز الكريدت حتى اكتمال الجلسة.",
    "Not enough credits. Visit the Credits page.": "رصيدك غير كافٍ. زر صفحة الرصيد.",
    "Session request sent! Demo booking confirmed.": "تم إرسال طلب الجلسة! تم تأكيد الحجز التجريبي.",

    /* ---- dashboard ---- */
    "WELCOME BACK": "أهلًا بعودتك",
    "Good evening, Alex.": "مساء الخير يا أليكس.",
    "Here's what's happening with your mentorship.": "إليك آخر مستجدات رحلتك مع الإرشاد.",
    "Credits balance": "رصيد الكريدت",
    "◉ available": "◉ متاح",
    "Upcoming sessions": "الجلسات القادمة",
    "next: tomorrow": "التالية: غدًا",
    "Sessions completed": "الجلسات المكتملة",
    "across 6 mentors": "مع 6 مرشدين",
    "Hours learned": "ساعات التعلّم",
    "this month": "هذا الشهر",
    "View all": "عرض الكل",
    "Growth Strategy · Tomorrow, 7:00 PM": "استراتيجية النمو · غدًا، 7:00 م",
    "Marketing · Friday, 5:30 PM": "التسويق · الجمعة، 5:30 م",
    "25 cr": "25 كريدت",
    "20 cr": "20 كريدت",
    "Recommended for you": "مقترح لك",
    "See more": "عرض المزيد",

    /* ---- credits ---- */
    "YOUR WALLET": "محفظتك",
    "Credits": "الرصيد",
    "Use credits to book conversations with experienced people.": "استخدم الكريدت لحجز جلسات مع أصحاب الخبرة.",
    "Current balance": "رصيدك الحالي",
    "Most popular": "الأكثر طلبًا",
    "Starter": "البداية",
    "Growth": "النمو",
    "Pro": "احترافي",
    "Buy for $10": "اشترِ مقابل $10",
    "Buy for $45": "اشترِ مقابل $45",
    "Buy for $80": "اشترِ مقابل $80",

    /* ---- auth ---- */
    "Log in to Mentora": "سجّل الدخول إلى Mentora",
    "Continue your journey with real-world experience.": "واصل رحلتك مع خبرات من أرض الواقع.",
    "Email": "البريد الإلكتروني",
    "Password": "كلمة المرور",
    "or": "أو",
    "Continue with Google": "المتابعة باستخدام Google",
    "Don't have an account?": "ليس لديك حساب؟",
    "Create one": "أنشئ حسابًا",
    "JOIN THE COMMUNITY": "انضم إلى المجتمع",
    "Build your unfair advantage.": "ابنِ ميزتك التنافسية.",
    "Get access to people who've already walked the path.": "تواصل مع أشخاص سبق لهم أن مشوا هذا الطريق.",
    "Full name": "الاسم الكامل",
    "Alex Morgan": "أليكس مورغان",
    "At least 8 characters": "8 أحرف على الأقل",
    "Create account": "إنشاء حساب",
    "Already have an account?": "لديك حساب بالفعل؟",
    "Demo login successful.": "تم تسجيل الدخول التجريبي بنجاح.",
    "Account created — welcome to Mentora!": "تم إنشاء الحساب — مرحبًا بك في Mentora!"
  };

  window.t = function (s) {
    return (lang === 'ar' && AR[s] !== undefined) ? AR[s] : s;
  };

  function tr(s) {
    var core = s.trim();
    if (!core) return s;
    var v = AR[core.replace(/\s+/g, ' ')];
    return v === undefined ? s : s.replace(core, function () { return v; });
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (lang !== 'ar') return;
    document.title = tr(document.title);
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.nodeName;
        return (p === 'SCRIPT' || p === 'STYLE' || p === 'NOSCRIPT') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    }), nodes = [], n;
    while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach(function (node) { node.nodeValue = tr(node.nodeValue); });
    document.querySelectorAll('[placeholder]').forEach(function (el) {
      el.setAttribute('placeholder', tr(el.getAttribute('placeholder')));
    });
  });
})();
