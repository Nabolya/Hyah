/** Answers describe how this site actually behaves; keep them in sync. */
export const faq = [
  {
    q: { ar: "إزاي أحجز موعد؟", en: "How do I book an appointment?" },
    a: {
      ar: "أنشئي حساب مريضة، أكملي بياناتك، ثم اختاري سبب الزيارة والطبيب واليوم والساعة. المواعيد كل نصف ساعة خلال الأربعة عشر يوماً القادمة.",
      en: "Create a patient account, complete your details, then pick the visit reason, doctor, day and time. Slots run every 30 minutes over the next 14 days.",
    },
  },
  {
    q: { ar: "أقدر ألغي الموعد؟", en: "Can I cancel an appointment?" },
    a: {
      ar: "نعم، من صفحتك قبل ميعاده، مع كتابة السبب. الوقت بيرجع متاح للحجز.",
      en: "Yes, from your page before it starts, with a reason. The slot becomes available again.",
    },
  },
  {
    q: { ar: "مين يقدر يشوف أشعتي وتحاليلي؟", en: "Who can see my scans and results?" },
    a: {
      ar: "أنتِ، ودكتورك المعالج، وفريق التمريض، وإدارة القسم. الملفات في مخزن خاص وبتتفتح بروابط مؤقتة.",
      en: "You, your treating doctor, the nursing team and the department admin. Files sit in private storage and open through short-lived links.",
    },
  },
  {
    q: { ar: "هل الأطباء بيسجلوا من الموقع؟", en: "Do doctors sign up on the site?" },
    a: {
      ar: "لا. حسابات الأطباء والتمريض ينشئها الأدمن، والتسجيل العام للمريضات فقط.",
      en: "No. Doctor and nurse accounts are created by the admin; public sign-up is for patients only.",
    },
  },
  {
    q: { ar: "حاسبة الحمل دقيقة؟", en: "How accurate is the pregnancy calculator?" },
    a: {
      ar: "تقدير من تاريخ آخر دورة. سونار تحديد عمر الحمل عند الطبيب هو المرجع.",
      en: "It is an estimate from your last period. Your doctor's dating scan takes precedence.",
    },
  },
] as const;
