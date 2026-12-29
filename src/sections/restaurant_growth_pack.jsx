/**
 * Brability — Restaurant Growth Pack (standalone React + Tailwind CSS)
 * Obsidian / Ember / Bronze / Aurora dark editorial page, EN & AR (RTL).
 */
import React, { useState, useEffect, useRef, useMemo } from "react";

const CONTACT = {
  email: "admin@brability.com",
  phoneDisplay: "+91 7667871166",
  whatsappBase: "https://wa.me/917667871166",
  siteUrl: "https://brability.com",
  leadhubUrl: "https://brability.com/leadhub",
  estimateUrl: "https://brability.com/estimate",
  packUrl: "https://brability.com/restaurant-growth-pack",
};

/** Safe clipboard copy with textarea fallback (no alert/confirm) */
async function copyTextSafely(text) {
  try {
    if (navigator?.clipboard?.writeText) { await navigator.clipboard.writeText(text); return true; }
  } catch { /* fallback below */ }
  try {
    const ta = Object.assign(document.createElement("textarea"), { value: text, readOnly: true });
    Object.assign(ta.style, { position: "fixed", top: "-9999px", left: "-9999px" });
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch { return false; }
}

/** Explicit desktop linebreaks that wrap naturally below xl */
const FormattedLines = ({ lines, className = "" }) => (
  <span className={className}>
    {lines.map((line, i) => (
      <React.Fragment key={i}>
        {line}{i < lines.length - 1 && (<><span className="xl:hidden"> </span><br className="hidden xl:inline" /></>)}
      </React.Fragment>
    ))}
  </span>
);

/** Reusable option pill group (Quote section + Project Modal) */
const OptionGroup = ({ options, value, onChange, tone = "ember" }) => (
  <div className="flex flex-wrap gap-1.5">
    {options.map((o) => {
      const on = value === o.id;
      const cls = on
        ? tone === "ember"
          ? "bg-[var(--accent-terracotta)] border-[var(--accent-ember)] text-[var(--text-white)]"
          : "bg-[var(--bg-elevated)] border-[var(--accent-ember)] text-[var(--text-white)]"
        : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-white)] hover:border-[var(--border-dashed)]";
      return <button key={o.id} type="button" onClick={() => onChange(o.id)} aria-pressed={on} className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${cls}`}>{o.label}</button>;
    })}
  </div>
);

/** Bilingual verified product content (EN + AR) */
const CONTENT = {
  en: {
    dir: "ltr", brandName: "brability.", brandTag: "Restaurant Growth Pack",
    nav: { langLabel: "Language selector", regionBadge: "India · Saudi Arabia · Gulf", whatsapp: "Ask on WhatsApp", whatsappShort: "WhatsApp" },
    hero: {
      headlineLine1: "YOUR RESTAURANT,", headlineLine2: "ALWAYS ANSWERING.",
      lead: "Your finest host, always on the floor: confirming WhatsApp bookings through every rush, drafting review replies in your voice, shaping weekly posts from your food, and closing each month with clear sales insights for India, Saudi Arabia, and the Gulf.",
      startBtn: "Start a project", walkthroughBtn: "Ask on WhatsApp",
      seeWorkingBtn: "See it working",
      trustPrimary: "Built for India, Saudi Arabia & the Gulf", trustSecondary: "Set up with you, approval always yours",
      phone: {
        headerTitle: "Your customer", headerSub: "Business Account", guestLabel: "Guest", botLabel: "Bot",
        guestMsg: "Hi, can we book a table for 4 tonight at 8:00 pm?",
        botMsg: "Booked: 4 people at 8:00 pm. Vegetarian menu ready — Paneer tikka, Falafel wrap & Mushroom biryani. See you tonight!",
        guestTime: "7:58 pm", botTime: "7:58 pm", today: "Today",
        encrypted: "Messages and calls are end-to-end encrypted.",
        livePill: "Live Guest Chat", interactPill: "Tap to Interact", placeholder: "Message",
      },
      impactCard: {
        kicker: "PACK SNAPSHOT · DONE WITH YOU", badge: "4 TOOLS · 1 PACK", bigStat: "24/7", bigStatSub: "Always Answering",
        bullets: ["Review replies in your voice", "Weekly posts ready to approve"],
        chartCallout: "Always On", chartCalloutSub: "Booking & FAQ trend",
        footnote: "Illustrative preview · Set up around your menu & hours",
      },
      streamCard: {
        kicker: "LIVE ACTIVITY STREAM · FRIDAY RUSH", badge: "AUTO-PILOT",
        rows: [
          { time: "07:42 PM", text: "Table for 4 booked on WhatsApp" },
          { time: "07:45 PM", text: "5★ Review drafted in your voice" },
          { time: "07:49 PM", text: "Friday's special post ready to approve" },
          { time: "07:54 PM", text: "Guest FAQ answered: menu & hours" },
        ],
      },
      stackCard: {
        kicker: "INTEGRATES WITH YOUR STACK", badge: "DONE WITH YOU",
        chips: [{ id: "wa", label: "WhatsApp Business" }, { id: "google", label: "Google Business & Reviews" }, { id: "ig", label: "Instagram & Socials" }, { id: "crm", label: "LeadHub CRM & Reports" }],
        footnote: "Your own accounts · Set up with you · Approval stays yours",
      },
    },
    pack: {
      kicker: "WHAT YOU GET", heading: "FOUR PARTS, ONE PACK.",
      subtext: "We set it up with you; ask on WhatsApp for a walkthrough.",
      illustrativeNote: "Illustrative preview mockups shown inside cards.",
      cards: [
        { id: "bot", num: "01", frontTag: "QUESTIONS · BOOKINGS", title: "AI WhatsApp bot", descLines: ["Answers questions about your menu, hours and location on", "WhatsApp, takes table bookings, and passes anything tricky to you."] },
        { id: "reviews", num: "02", frontTag: "YOUR VOICE · DRAFTED", title: "Automatic review replies", descLines: ["Drafts a reply to each new review in", "your voice, so every guest who writes", "gets an answer."] },
        { id: "social", num: "03", frontTag: "WEEKLY · READY TO REVIEW", title: "Social post generation", descLines: ["Prepares posts from your menu and", "photos each week, ready for you to", "approve."] },
        { id: "report", num: "04", frontTag: "MONTHLY · PLAIN LANGUAGE", title: "Monthly sales insight report", descLines: ["Once a month: what people asked, what they said in reviews,", "what sold, and what to change."] },
      ],
      mockups: {
        waTitle: "WhatsApp Bot", waSub: "Restaurant Assistant", waPill1: "+38% Bookings", waPill2: "Automated 24/7", waMsg1: "Menu?",
        waMsg2Lines: ["Here is our menu! We're open 11", "AM - 10 PM. Would you like to", "book a table?"],
        waMsg3: "Book table for 4 at 7 PM", waMsg4: "Table reserved for 4 at 7:00 PM!",
        reviewPill: "+24% Guest Return", reviewDraftLabel: "Draft",
        reviewDraftLines: ['"Thanks for visiting! Glad', 'you enjoyed the food..."'],
        reviewApprove: "Approve", reviewApproved: "Approved",
        igCaptionLines: ["Prepares posts from your", "menu and photos each week..."],
        igReady: "Ready to Review", igApproved: "Approved",
        analyticsTitle: "Monthly Analytics",
        analyticsPill1: "Top Dish: Truffle Burger", analyticsPill2: "Most Asked: Hours & Bookings", analyticsPill3: "Sentiment: 96% Positive",
        analyticsAmount: "$12,480", analyticsUnit: "/ mo",
      },
    },
    demo: {
      kicker: "SEE IT WORKING", heading: "THE BOT, ON A BUSY EVENING.",
      subtext: "An example conversation. The bot learns your menu, hours and answers, takes bookings, and passes anything tricky to you.",
      headerBrand: "Your customer", headerChannel: "WhatsApp Business · Example",
      prev: "Prev", next: "Next", tryIt: "Try it yourself",
      hint: "Tap quick replies or type a message inside the iPhone to test the bot.",
      bookedStamp: "Booked: 4 people at 8:00 pm", vegHeader: "Vegetarian menu",
      vegItems: ["Paneer tikka", "Falafel wrap", "Mushroom biryani", "Mint lemonade"], vegNote: "Included in guest reply",
      quickReplies: ["8:00 pm", "9:30 pm", "Vegetarian menu", "Opening hours", "Location"],
      inputPlaceholder: "Message",
      onlineStatus: "online",
      typingStatus: "typing...",
      today: "Today",
      encrypted: "Messages and calls are end-to-end encrypted. No one outside of this chat, not even WhatsApp, can read or listen to them.",
      steps: [
        { id: "s1", label: "Guest inquiry", caption: "Dinner table request arrives on WhatsApp." },
        { id: "s2", label: "Available slots", caption: "Bot checks free evening slots and responds clearly." },
        { id: "s3", label: "Booking & veg menu", caption: "Confirms table for 4 and shares vegetarian dishes." },
        { id: "s4", label: "Next-morning review", caption: "New 5-star review triggers a reply draft for approval." },
      ],
      chat: {
        guest1: "Hi, do you have a table for 4 tonight?", guest1Time: "6:42 pm",
        bot1: "Hello! 8:00 pm and 9:30 pm are free tonight. Which suits you?", bot1Time: "6:42 pm",
        guest2: "8 pm, please. Do you have vegetarian dishes?", guest2Time: "6:43 pm",
        bot2: "Booked: 4 people at 8:00 pm. Yes, here is our vegetarian menu.", bot2Time: "6:43 pm",
      },
      reviewKicker: "Next morning · New 5-star review", reviewStarsLabel: "5 out of 5 stars", reviewQuote: "“Lovely staff.”",
      draftLabel: "Drafted reply preview", statusWaiting: "Waiting for approval", statusApproved: "Approved (preview)",
      draftText: "A reply is drafted for you to approve.", draftDisclaimer: "Preview only — nothing posts without owner sign-off.",
      approveBtn: "Approve reply", unapproveBtn: "Reset preview",
    },
    fit: {
      whoKicker: "WHO IT SUITS", whoHeading: "BUILT FOR REAL SERVICE.",
      whoItems: ["Restaurants and cafés", "Places that get questions and bookings on WhatsApp", "Cloud kitchens taking orders by message", "Restaurants with reviews on Google", "One restaurant or a few branches"],
      needsKicker: "WHAT WE NEED FROM YOU", needsHeading: "FOUR THINGS TO START.",
      needsHint: "Tick off what you already have handy before messaging us.", readyLabel: "ready", readyComplete: "You have everything needed to kick off setup.",
      needsItems: [
        { num: "01", text: "Your menu, prices and opening hours" },
        { num: "02", text: "Access to your WhatsApp Business number" },
        { num: "03", text: "Your Google and social accounts" },
        { num: "04", text: "Photos of your food and your place" },
      ],
    },
    setup: {
      kicker: "HOW IT STARTS", heading: "SET UP WITH YOU, STEP BY STEP.",
      subtext: "No complicated onboarding maze — just three straightforward stages.",
      steps: [
        { num: "01", title: "Tell us about your place", desc: "Start a project or message us on WhatsApp. Menu, hours, locations, review and social accounts." },
        { num: "02", title: "We set it up", desc: "The bot learns your menu and answers, reviews and socials are connected, you approve the first posts." },
        { num: "03", title: "You read the report", desc: "Every month: what people asked, what they said in reviews, what sold, and what to change." },
      ],
    },
    quote: {
      kicker: "WHAT IT COSTS", heading: "GET A CLEAR MONTHLY QUOTE.",
      headingLine1: "GET A CLEAR", headingLine2: "MONTHLY QUOTE.",
      subtext: "Tell us about your place and we send a written quote for the full pack, agreed before anything is set up.",
      includedKicker: "INCLUDED IN EVERY QUOTE",
      includedBadge: "4 TOOLS · 1 PACK",
      pricingAnchorTitle: "Tailored monthly",
      pricingAnchorSub: "Scoped to your venue, menu & branches",
      includedItems: [
        { id: "bot", title: "AI WhatsApp bot", desc: "Menu, hours, bookings & handoffs", tag: "24/7" },
        { id: "reviews", title: "Automatic review replies", desc: "Drafted in your natural voice", tag: "Per review" },
        { id: "social", title: "Social post generation", desc: "Built from your menu & food photos", tag: "Weekly" },
        { id: "report", title: "Monthly sales insight report", desc: "Questions, reviews, top sellers & actions", tag: "Monthly" },
      ],
      assurances: [
        { label: "Agreed upfront", sub: "Before setup starts" },
        { label: "Your accounts", sub: "Full ownership" },
        { label: "Your approval", sub: "Replies & posts" },
      ],
      builderTitle: "Build your quote brief",
      venueLabel: "Venue type", branchLabel: "Branches",
      detailsLabel: "Venue details", optionalLabel: "optional",
      prioritiesLabel: "What matters most",
      venueTypes: [{ id: "restaurant", label: "Restaurant / Café" }, { id: "cloud", label: "Cloud kitchen" }, { id: "multi", label: "Multi-branch group" }],
      branchCounts: [{ id: "1", label: "1 location" }, { id: "2-3", label: "2–3 branches" }, { id: "4+", label: "4+ branches" }],
      branchMeta: {
        "1": "Single WhatsApp Business number, Google profile, and menu setup.",
        "2-3": "Shared brand voice with branch-level booking and review handling.",
        "4+": "Multi-location configuration and consolidated monthly reporting.",
      },
      focusOptions: [
        { id: "bilingual", label: "Bilingual menu (EN/AR)" },
        { id: "volume", label: "High WhatsApp volume" },
        { id: "reviews", label: "Google review replies" },
        { id: "socials", label: "Weekly food posts" },
      ],
      namePlaceholder: "Restaurant or café name",
      cityPlaceholder: "City (e.g., Bengaluru / Dammam)",
      previewLabel: "Pre-filled WhatsApp message",
      previewTo: "Brability",
      copyBtn: "Copy", copiedToast: "Copied message to clipboard", primaryCta: "Get a clear monthly quote",
      secondaryCta: "Start a project", freeCheckCta: "Take the free check",
      emailHint: "Prefer e-mail?",
      buildMessage: (v, b, n, c = "", focusLabels = []) => {
        const place = [n.trim(), c.trim()].filter(Boolean).join(", ");
        const focusText = focusLabels.length ? ` Focus: ${focusLabels.join(", ")}.` : "";
        return `Hi Brability, I'd like a clear monthly quote for the Restaurant Growth Pack${place ? ` for ${place}` : ""}. Venue: ${v}, ${b}.${focusText}`;
      },
    },
    floating: { start: "Start a project", whatsapp: "WhatsApp" },
    footer: {
      tagline: "your restaurant, always answering.", locations: "Bengaluru, India · Dammam, Saudi Arabia",
      copyright: "© 2026 Brability", note: "Quotes agreed before anything is set up.",
      navLinks: [{ label: "Growth Pack", href: CONTACT.packUrl }, { label: "LeadHub CRM", href: CONTACT.leadhubUrl }, { label: "Estimator", href: CONTACT.estimateUrl }, { label: "Brability Home", href: CONTACT.siteUrl }],
    },
    modal: {
      kicker: "Project Brief", heading: "START A PROJECT.",
      subtext: "Share the basics about your venue. Send directly via WhatsApp, e-mail, or copy the brief.",
      closeLabel: "Close project brief modal", nameLabel: "Venue name", namePlaceholder: "e.g., Spice Courtyard Café",
      cityLabel: "City", cityPlaceholder: "e.g., Bengaluru / Dammam", contactLabel: "Your phone or e-mail",
      contactPlaceholder: "Where should we send the quote?", notesLabel: "Notes (optional)",
      notesPlaceholder: "Menu languages, WhatsApp volume, or branches...",
      whatsappCta: "Send on WhatsApp", emailCta: "E-mail", copyCta: "Copy brief", copiedToast: "Brief copied to clipboard",
    },
  },
  ar: {
    dir: "rtl", brandName: "brability.", brandTag: "باقة نمو المطاعم",
    nav: { langLabel: "اختيار اللغة", regionBadge: "الهند · السعودية · الخليج", whatsapp: "اسأل عبر واتساب", whatsappShort: "واتساب" },
    hero: {
      headlineLine1: "مطعمك،", headlineLine2: "يرد دائماً على ضيوفك.",
      lead: "أذكى مضيف في مطعمك، حاضر دائماً في الصالة: يؤكد حجوزات واتساب في كل ذروة، ويصوغ ردود التقييمات بأسلوبك الدافئ، ويُعدّ منشورات أسبوعية من صور أطباقك، ويختم كل شهر برؤى مبيعات واضحة للهند والسعودية والخليج.",
      startBtn: "ابدأ مشروعك", walkthroughBtn: "اسأل عبر واتساب",
      seeWorkingBtn: "شاهدها تعمل",
      trustPrimary: "مصممة للهند والسعودية والخليج", trustSecondary: "نعدّها معك، والقرار دائماً بيدك",
      phone: {
        headerTitle: "عميلك", headerSub: "حساب تجاري", guestLabel: "ضيف", botLabel: "البوت",
        guestMsg: "مرحباً، هل يمكننا حجز طاولة لـ 4 أشخاص الليلة الساعة 8:00 م؟",
        botMsg: "تم الحجز: 4 أشخاص الساعة 8:00 م. القائمة النباتية جاهزة: بانير تكا، راب فلافل، وبرياني فطر. بانتظاركم!",
        guestTime: "7:58 م", botTime: "7:58 م", today: "اليوم",
        encrypted: "الرسائل والمكالمات مشفّرة تماماً بين الطرفين.",
        livePill: "محادثة ضيف مباشرة", interactPill: "اضغط للتجربة", placeholder: "رسالة",
      },
      impactCard: {
        kicker: "لمحة الباقة · إعداد مشترك", badge: "4 أدوات · باقة واحدة", bigStat: "24/7", bigStatSub: "رد مستمر دائماً",
        bullets: ["ردود تقييمات بأسلوب مطعمك", "منشورات أسبوعية جاهزة للموافقة"],
        chartCallout: "متصل دائماً", chartCalloutSub: "مسار الحجز والاستفسار",
        footnote: "معاينة توضيحية · تُعدّ وفق قائمتك وأوقاتك",
      },
      streamCard: {
        kicker: "سجل النشاط المباشر · ذروة الجمعة", badge: "تشغيل تلقائي",
        rows: [
          { time: "07:42 PM", text: "تم حجز طاولة لـ 4 عبر واتساب" },
          { time: "07:45 PM", text: "مسودة رد على تقييم 5★ بأسلوبك" },
          { time: "07:49 PM", text: "منشور طبق الجمعة جاهز للموافقة" },
          { time: "07:54 PM", text: "إجابة استفسار: القائمة والأوقات" },
        ],
      },
      stackCard: {
        kicker: "يتكامل مع أدوات مطعمك", badge: "إعداد معك",
        chips: [{ id: "wa", label: "واتساب للأعمال" }, { id: "google", label: "جوجل وتقييمات الضيوف" }, { id: "ig", label: "إنستغرام والسوشيال" }, { id: "crm", label: "LeadHub CRM والتقارير" }],
        footnote: "بحساباتك الرسمية · إعداد مشترك · القرار بيدك",
      },
    },
    pack: {
      kicker: "ماذا تحصل عليه", heading: "أربعة أجزاء، باقة واحدة.",
      subtext: "نعدّها معك خطوة بخطوة؛ تواصل معنا عبر واتساب لجولة تعريفية.",
      illustrativeNote: "نماذج توضيحية لواجهات الأدوات داخل البطاقات.",
      cards: [
        { id: "bot", num: "01", frontTag: "أسئلة · حجوزات", title: "بوت واتساب بالذكاء الاصطناعي", descLines: ["يجيب عن أسئلة المنيو وساعات العمل والموقع على واتساب،", "ويأخذ الحجوزات، ويحوّل أي طلب حساس إليك مباشرة."] },
        { id: "reviews", num: "02", frontTag: "بأسلوبك · مسودة", title: "ردود تلقائية على التقييمات", descLines: ["يجهّز مسودة رد لكل تقييم جديد", "بصوت مطعمك حتى لا يبقى أي ضيف", "دون رد."] },
        { id: "social", num: "03", frontTag: "أسبوعياً · جاهز للمراجعة", title: "توليد منشورات السوشيال", descLines: ["يُعدّ منشورات أسبوعية من صورك", "وقائمة الطعام، وتبقى جاهزة", "لاعتمادك قبل النشر."] },
        { id: "report", num: "04", frontTag: "شهرياً · لغة واضحة", title: "تقرير رؤى المبيعات الشهري", descLines: ["مرة كل شهر: ماذا سأل الضيوف، وماذا قالوا في التقييمات،", "وما الذي حقق أعلى مبيعات، وما الذي يُستحسن تعديله."] },
      ],
      mockups: {
        waTitle: "بوت واتساب", waSub: "مساعد المطعم", waPill1: "+38% حجوزات", waPill2: "تلقائي 24/7", waMsg1: "المنيو؟",
        waMsg2Lines: ["هذه قائمة الطعام! نفتح يومياً", "11 صباحاً - 10 مساءً. هل ترغب", "في حجز طاولة؟"],
        waMsg3: "احجز طاولة لـ 4 الساعة 7 مساءً", waMsg4: "تم حجز طاولة لـ 4 الساعة 7:00!",
        reviewPill: "+24% عودة الضيوف", reviewDraftLabel: "مسودة",
        reviewDraftLines: ['"شكراً لزيارتك! سعداء بأن', 'الطعام أعجبك..."'],
        reviewApprove: "اعتماد", reviewApproved: "تم الاعتماد",
        igCaptionLines: ["يُعدّ منشورات أسبوعية من صورك", "وقائمة طعامك..."],
        igReady: "جاهز للمراجعة", igApproved: "تم الاعتماد",
        analyticsTitle: "التحليلات الشهرية",
        analyticsPill1: "الأكثر طلباً: برغر الترافل", analyticsPill2: "أكثر سؤال: الأوقات والحجوزات", analyticsPill3: "الانطباع: 96% إيجابي",
        analyticsAmount: "$12,480", analyticsUnit: "/ شهر",
      },
    },
    demo: {
      kicker: "شاهدها تعمل", heading: "البوت في أمسية مزدحمة.",
      subtext: "محادثة توضيحية. يتعلّم البوت قائمة طعامك وأوقاتك، ويؤكد الحجوزات، ويحوّل ما يحتاج تدخلاً إليك.",
      headerBrand: "عميلك", headerChannel: "واتساب للأعمال · مثال",
      prev: "السابق", next: "التالي", tryIt: "جرّب بنفسك",
      hint: "اضغط على الردود السريعة أو اكتب رسالة داخل الآيفون لتجربة البوت.",
      bookedStamp: "تم الحجز: 4 أشخاص الساعة 8:00 مساءً", vegHeader: "القائمة النباتية",
      vegItems: ["بانير تكا", "راب فلافل", "برياني فطر", "ليموناضة بالنعناع"], vegNote: "مُضمن ضمن رد الضيف",
      quickReplies: ["8:00 مساءً", "9:30 مساءً", "القائمة النباتية", "ساعات العمل", "الموقع"],
      inputPlaceholder: "رسالة",
      onlineStatus: "متصل الآن",
      typingStatus: "يكتب الآن...",
      today: "اليوم",
      encrypted: "الرسائل والمكالمات مشفّرة تماماً بين الطرفين. لا يمكن لأي شخص خارج هذه الدردشة قراءتها أو الاستماع إليها.",
      steps: [
        { id: "s1", label: "استفسار الضيف", caption: "وصول طلب حجز طاولة عبر واتساب." },
        { id: "s2", label: "الأوقات المتاحة", caption: "يعرض البوت الأوقات الشاغرة في نفس المساء." },
        { id: "s3", label: "تأكيد الحجز والمنيو", caption: "يؤكد الحجز لـ 4 أشخاص ويرسل الأطباق النباتية." },
        { id: "s4", label: "تقييم الصباح التالي", caption: "تقييم 5 نجوم جديد يجهّز مسودة رد للموافقة." },
      ],
      chat: {
        guest1: "مرحباً، هل توجد طاولة لـ 4 أشخاص الليلة؟", guest1Time: "6:42 م",
        bot1: "أهلاً بك! لدينا طاولات متاحة الساعة 8:00 و9:30 مساءً. أي وقت يناسبك؟", bot1Time: "6:42 م",
        guest2: "الساعة 8 من فضلك. هل لديكم أطباق نباتية؟", guest2Time: "6:43 م",
        bot2: "تم الحجز: 4 أشخاص الساعة 8:00 مساءً. نعم، هذه قائمتنا النباتية.", bot2Time: "6:43 م",
      },
      reviewKicker: "صباح اليوم التالي · تقييم 5 نجوم جديد", reviewStarsLabel: "5 من أصل 5 نجوم", reviewQuote: "«طاقم رائع ولطيف.»",
      draftLabel: "معاينة مسودة الرد", statusWaiting: "بانتظار الاعتماد", statusApproved: "تم الاعتماد (معاينة)",
      draftText: "تم إعداد مسودة رد بانتظار موافقتك قبل النشر.", draftDisclaimer: "معاينة فقط — لا يُنشر أي رد دون اعتمادك.",
      approveBtn: "اعتماد الرد", unapproveBtn: "إعادة المعاينة",
    },
    fit: {
      whoKicker: "لمن تناسب الباقة", whoHeading: "مصممة للعمل اليومي.",
      whoItems: ["المطاعم والمقاهي", "الأماكن التي تتلقى أسئلة وحجوزات على واتساب", "المطابخ السحابية التي تستقبل الطلبات عبر الرسائل", "المطاعم التي تتلقى تقييمات على جوجل", "فرع واحد أو عدة فروع"],
      needsKicker: "ماذا نحتاج منك", needsHeading: "أربعة أشياء للبدء.",
      needsHint: "علّم على العناصر الجاهزة لديك قبل التواصل.", readyLabel: "جاهز", readyComplete: "كل المطلوب جاهز لبدء الإعداد.",
      needsItems: [
        { num: "01", text: "قائمة الطعام والأسعار وساعات العمل" },
        { num: "02", text: "الوصول إلى رقم واتساب للأعمال" },
        { num: "03", text: "حسابات جوجل والتواصل الاجتماعي" },
        { num: "04", text: "صور أطباقك والمكان" },
      ],
    },
    setup: {
      kicker: "كيف نبدأ", heading: "نعدّها معك خطوة بخطوة.", subtext: "ثلاث مراحل واضحة دون تعقيد.",
      steps: [
        { num: "01", title: "أخبرنا عن مطعمك", desc: "ابدأ مشروعاً أو راسلنا عبر واتساب بالمنيو والأوقات والفروع والحسابات." },
        { num: "02", title: "نتولى الإعداد", desc: "يتعلّم البوت قائمتك وإجاباتك، ونربط التقييمات والسوشيال، وتعتمد أول المنشورات." },
        { num: "03", title: "تقرأ التقرير", desc: "كل شهر: ماذا سأل الضيوف، وماذا قالوا في التقييمات، وما الذي بيع، وما الذي يُعدّل." },
      ],
    },
    quote: {
      kicker: "التكلفة", heading: "احصل على عرض شهري واضح.",
      headingLine1: "احصل على عرض", headingLine2: "شهري واضح.",
      subtext: "أخبرنا عن مطعمك ونرسل لك عرض سعر مكتوباً وواضحاً للباقة كاملة، نتفق عليه قبل أي إعداد.",
      includedKicker: "مشمول في كل عرض",
      includedBadge: "4 أدوات · باقة واحدة",
      pricingAnchorTitle: "تسعير شهري مخصص",
      pricingAnchorSub: "وفق نوع مطعمك وقائمتك وعدد الفروع",
      includedItems: [
        { id: "bot", title: "بوت واتساب بالذكاء الاصطناعي", desc: "المنيو والأوقات والحجوزات والتحويل", tag: "24/7" },
        { id: "reviews", title: "ردود تلقائية على التقييمات", desc: "مسودات بأسلوب مطعمك الطبيعي", tag: "لكل تقييم" },
        { id: "social", title: "توليد منشورات السوشيال", desc: "من قائمة طعامك وصور أطباقك", tag: "أسبوعياً" },
        { id: "report", title: "تقرير رؤى المبيعات الشهري", desc: "الأسئلة والتقييمات والأكثر مبيعاً", tag: "شهرياً" },
      ],
      assurances: [
        { label: "اتفاق مسبق", sub: "قبل بدء الإعداد" },
        { label: "حساباتك أنت", sub: "ملكية كاملة" },
        { label: "اعتمادك أولاً", sub: "للردود والمنشورات" },
      ],
      builderTitle: "جهّز ملخص العرض",
      venueLabel: "نوع النشاط", branchLabel: "عدد الفروع",
      detailsLabel: "تفاصيل المكان", optionalLabel: "اختياري",
      prioritiesLabel: "الأهم بالنسبة لك",
      venueTypes: [{ id: "restaurant", label: "مطعم / مقهى" }, { id: "cloud", label: "مطبخ سحابي" }, { id: "multi", label: "مجموعة فروع" }],
      branchCounts: [{ id: "1", label: "فرع واحد" }, { id: "2-3", label: "2–3 فروع" }, { id: "4+", label: "4+ فروع" }],
      branchMeta: {
        "1": "إعداد رقم واتساب للأعمال وملف جوجل وقائمة طعام واحدة.",
        "2-3": "نبرة واحدة لعلامتك مع إدارة الحجوزات والتقييمات لكل فرع.",
        "4+": "تهيئة متعددة الفروع وتقرير شهري موحّد للمجموعة.",
      },
      focusOptions: [
        { id: "bilingual", label: "منيو بالعربية والإنجليزية" },
        { id: "volume", label: "رسائل واتساب كثيرة" },
        { id: "reviews", label: "ردود تقييمات جوجل" },
        { id: "socials", label: "منشورات أسبوعية للطعام" },
      ],
      namePlaceholder: "اسم المطعم أو المقهى",
      cityPlaceholder: "المدينة (مثال: الدمام / بنغالور)",
      previewLabel: "رسالة واتساب جاهزة",
      previewTo: "Brability",
      copyBtn: "نسخ", copiedToast: "تم نسخ الرسالة", primaryCta: "احصل على عرض شهري واضح",
      secondaryCta: "ابدأ مشروعك", freeCheckCta: "خذ الفحص المجاني",
      emailHint: "تفضل البريد؟",
      buildMessage: (v, b, n, c = "", focusLabels = []) => {
        const place = [n.trim(), c.trim()].filter(Boolean).join("، ");
        const focusText = focusLabels.length ? ` الأولويات: ${focusLabels.join("، ")}.` : "";
        return `مرحباً Brability، أرغب في عرض سعر شهري واضح لباقة نمو المطاعم${place ? ` لمطعم ${place}` : ""}. النوع: ${v}، ${b}.${focusText}`;
      },
    },
    floating: { start: "ابدأ مشروعك", whatsapp: "واتساب" },
    footer: {
      tagline: "مطعمك، يرد دائماً.", locations: "بنغالور، الهند · الدمام، السعودية",
      copyright: "© 2026 Brability", note: "يتم الاتفاق على العرض قبل أي إعداد.",
      navLinks: [{ label: "باقة النمو", href: CONTACT.packUrl }, { label: "LeadHub CRM", href: CONTACT.leadhubUrl }, { label: "حاسبة التقدير", href: CONTACT.estimateUrl }, { label: "الرئيسية", href: CONTACT.siteUrl }],
    },
    modal: {
      kicker: "ملخص المشروع", heading: "ابدأ مشروعك.",
      subtext: "شارك تفاصيل مطعمك الأساسية وأرسلها عبر واتساب أو البريد الإلكتروني أو انسخ الملخص.",
      closeLabel: "إغلاق نافذة المشروع", nameLabel: "اسم المطعم أو المقهى", namePlaceholder: "مثال: كافيه سبايس كورتيارد",
      cityLabel: "المدينة", cityPlaceholder: "مثال: الدمام / بنغالور", contactLabel: "رقمك أو بريدك الإلكتروني",
      contactPlaceholder: "أين نرسل لك عرض السعر؟", notesLabel: "ملاحظات (اختياري)",
      notesPlaceholder: "لغات المنيو، حجم الرسائل، أو الفروع...",
      whatsappCta: "إرسال عبر واتساب", emailCta: "بريد إلكتروني", copyCta: "نسخ الملخص", copiedToast: "تم نسخ الملخص",
    },
  },
};

/** Compact data-driven inline SVG icon registry (zero external deps) */
const ICONS = {
  whatsapp: { body: <><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.4L3 20.5l1.7-5.3A8.5 8.5 0 1 1 21 11.5z" /><path d="M9.5 9.2c.2-.4.6-.5 1-.3l.8.6c.2.2.3.5.2.8l-.3.7c.4.8 1.1 1.5 1.9 1.9l.7-.3c.3-.1.6 0 .8.2l.6.8c.2.4.1.8-.3 1-.9.4-2.1.2-3.4-1.1s-1.5-2.5-1.1-3.4z" /></> },
  arrowUpRight: { body: <><path d="M7 17L17 7" /><path d="M8 7h9v9" /></> },
  arrowRight: { body: <><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></> },
  chevronLeft: { body: <path d="M15 18l-6-6 6-6" /> },
  chevronRight: { body: <path d="M9 18l6-6-6-6" /> },
  chevronDown: { body: <path d="M6 9l6 6 6-6" /> },
  check: { body: <path d="M5 12.5l4.5 4.5L19 7.5" /> },
  starFilled: { fill: true, body: <path d="M12 2.5l2.9 5.88 6.5.94-4.7 4.58 1.1 6.47L12 17.3l-5.8 3.07 1.1-6.47-4.7-4.58 6.5-.94L12 2.5z" /> },
  star: { body: <path d="M12 3l2.7 5.47 6.03.88-4.36 4.25 1.03 6-5.4-2.84-5.4 2.84 1.03-6L3.27 9.35l6.03-.88L12 3z" /> },
  bot: { body: <><path d="M12 4v3" /><circle cx="12" cy="3" r="1" /><rect x="4" y="7" width="16" height="12" rx="4" /><circle cx="9.5" cy="13" r="1" fill="currentColor" stroke="none" /><circle cx="14.5" cy="13" r="1" fill="currentColor" stroke="none" /><path d="M2 13h2M20 13h2" /></> },
  instagram: { body: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" /></> },
  barChart: { body: <path d="M4 20h16M7 20v-6M12 20v-11M17 20v-15" /> },
  replay: { body: <><path d="M4 12a8 8 0 1 0 2.34-5.66L4 8.5" /><path d="M4 3.5v5h5" /></> },
  mail: { body: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></> },
  phone: { body: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2C10.16 21 3 13.84 3 6a2 2 0 0 1 2-2z" /> },
  copy: { body: <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></> },
  sparkle: { fill: true, body: <><path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9-1.9 5.6-1.9-5.6-5.6-1.9 5.6-1.9L12 2.5z" /><path d="M19 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" /></> },
  chat: { fill: true, body: <path d="M12 3.5c-4.97 0-9 3.58-9 8 0 1.97.8 3.77 2.13 5.17L4 20.5l4.3-1.48c1.16.32 2.41.48 3.7.48 4.97 0 9-3.58 9-8s-4.03-8-9-8z" /> },
  info: { body: <><circle cx="12" cy="12" r="9" /><path d="M12 16v-4M12 8h.01" /></> },
  close: { body: <path d="M6 6l12 12M18 6L6 18" /> },
};

const Icon = ({ name, className = "w-4 h-4", strokeWidth = 1.8 }) => {
  const def = ICONS[name] || ICONS.close;
  return (
    <svg viewBox="0 0 24 24" className={className} fill={def.fill ? "currentColor" : "none"} stroke={def.fill ? "none" : "currentColor"} strokeWidth={def.fill ? undefined : strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {def.body}
    </svg>
  );
};

/* ---------- Hero 3D iPhone Chassis & Hardware Data ---------- */
const CHASSIS_DEPTH = 24;
const HALF_DEPTH = CHASSIS_DEPTH / 2;
const RAIL_DEPTH = 22.8;
const BRUSH = "repeating-linear-gradient(90deg, rgba(255,255,255,0.022) 0px, rgba(255,255,255,0.022) 1px, transparent 1px, transparent 3px)";
const BRUSH_H = "repeating-linear-gradient(0deg, rgba(255,255,255,0.022) 0px, rgba(255,255,255,0.022) 1px, transparent 1px, transparent 3px)";

// 24 contoured slices for smooth, gap-free rounded Grade 5 titanium corners
const CHASSIS_SLICES = Array.from({ length: 24 }, (_, i) => {
  const z = +(-0.6 - i * 0.99).toFixed(2);
  const t = i / 23;
  // Subtle rounded chamfer taper on the rear edge (front bevel is handled by the outer lip)
  const inset = i === 22 ? 0.35 : i === 23 ? 0.85 : 0;
  const radius = +(42 - inset).toFixed(2);
  const lift = i === 0 ? 18 : i === 1 ? 8 : i === 22 ? 6 : i === 23 ? -6 : Math.round(Math.sin(t * Math.PI * 1.15) * 6);
  const c = (base) => {
    const v = Math.max(0, Math.min(255, base + lift));
    return `rgb(${v},${v + 1},${v + 5})`;
  };
  const bg = i === 23
    ? "linear-gradient(155deg,#1d1e24 0%,#0f1014 58%,#08090b 100%)"
    : `linear-gradient(180deg, ${c(104)} 0%, ${c(56)} 10%, ${c(34)} 26%, ${c(63)} 46%, ${c(27)} 68%, ${c(21)} 84%, rgba(91,54,40,0.96) 95%, ${c(36)} 100%)`;
  const ba = i === 0 ? 0.32 : i === 1 ? 0.14 : i === 22 ? 0.14 : i === 23 ? 0.18 : 0.025;
  return { z, inset, radius, bg, ba };
});

// Matched vertical studio sheen across rails & rounded corners (warm ember bounce at bottom)
const SIDE_RAIL_BG = "linear-gradient(180deg,#686c77 0%,#383b44 10%,#22242a 26%,#3f434d 46%,#1b1d22 68%,#15161b 84%,#5b3628 95%,#241c1a 100%)";
const SIDE_BTN_GRAD = "linear-gradient(180deg,#d8dce6 0%,#7f8592 10%,#2e3139 30%,#4e535f 52%,#1d1f25 76%,#6c4232 95%,#2d1d17 100%)";
const SIDE_BTN_WALL = "linear-gradient(180deg,#c8cdd8 0%,#6d727e 14%,#2d3038 36%,#4b505c 54%,#191b21 80%,#683f2f 96%,#261914 100%)";

const LEFT_BUTTONS = [
  { id: "action", top: "16.8%", height: "4.3%", width: 7.0, protrude: 2.9 },
  { id: "vol-up", top: "25.0%", height: "7.9%", width: 7.0, protrude: 2.9 },
  { id: "vol-dn", top: "35.1%", height: "7.9%", width: 7.0, protrude: 2.9 },
];

const RIGHT_BUTTONS = [
  { id: "power", top: "27.4%", height: "11.8%", width: 7.4, protrude: 3.0 },
];

/** True extruded 3D CNC-machined titanium side button */
const ChassisButton = ({ side, top, height, width, protrude }) => {
  const isLeft = side === "left";
  const sign = isLeft ? -1 : 1;
  const rot = isLeft ? "-90deg" : "90deg";
  const sliceOffsets = [0.65, 1.15, 1.65, 2.15, 2.6].filter((d) => d < protrude - 0.1);
  const faceW = +(protrude - 0.12).toFixed(2);
  const frontZ = +(-HALF_DEPTH + width / 2).toFixed(2);

  return (
    <div className={`absolute ${isLeft ? "left-0" : "right-0"} w-0 rgp-preserve-3d`} style={{ top, height }}>
      {/* Recessed CNC-milled slot & contact shadow gasket on the side rail */}
      <div
        className="absolute rounded-full"
        style={{
          top: -1.4,
          bottom: -1.4,
          width: width + 1.8,
          left: -(width + 1.8) / 2,
          background: "#060709",
          boxShadow: "0 0 0 0.7px rgba(255,255,255,0.16), inset 0 1px 1px rgba(0,0,0,0.95)",
          transform: `translateX(${sign * 0.34}px) translateZ(-${HALF_DEPTH}px) rotateY(${rot})`,
          backfaceVisibility: "hidden",
        }}
      />
      {/* Tight extruded pill slices sealing the curved top/bottom ends */}
      {sliceOffsets.map((d, idx) => (
        <div
          key={d}
          className="absolute top-0 bottom-0 rounded-full"
          style={{
            width,
            left: -width / 2,
            background: idx === 0
              ? "linear-gradient(180deg,#595e6a 0%,#23252c 35%,#14151a 78%,#3a241c 100%)"
              : SIDE_BTN_WALL,
            transform: `translateX(${sign * d}px) translateZ(-${HALF_DEPTH}px) rotateY(${rot})`,
            backfaceVisibility: "hidden",
          }}
        />
      ))}
      {/* Continuous front-facing protrusion wall (+Z face) along the straight edge */}
      <div
        className="absolute"
        style={{
          top: Math.max(2.6, width / 2 - 0.3),
          bottom: Math.max(2.6, width / 2 - 0.3),
          width: faceW,
          left: isLeft ? -(faceW + 0.14) : 0.14,
          borderRadius: isLeft ? "1.1px 0 0 1.1px" : "0 1.1px 1.1px 0",
          backgroundImage: `${BRUSH_H}, ${SIDE_BTN_WALL}`,
          boxShadow: "inset 0 1px 0.5px rgba(255,255,255,0.34), inset 0 -1px 0.5px rgba(0,0,0,0.5)",
          transform: `translateZ(${frontZ}px)`,
        }}
      />
      {/* Outer chamfered titanium pill cap */}
      <div
        className="absolute top-0 bottom-0 rounded-full"
        style={{
          width,
          left: -width / 2,
          backgroundImage: `${BRUSH}, ${SIDE_BTN_GRAD}`,
          border: "0.8px solid rgba(255,255,255,0.24)",
          boxShadow: "inset 0 1px 0.7px rgba(255,255,255,0.56), inset 0 -1px 0.8px rgba(238,85,50,0.28), inset 1px 0 0 rgba(255,255,255,0.22), inset -1px 0 0 rgba(0,0,0,0.48)",
          transform: `translateX(${sign * protrude}px) translateZ(-${HALF_DEPTH}px) rotateY(${rot})`,
          backfaceVisibility: "hidden",
        }}
      />
    </div>
  );
};

const StackChipIcon = ({ id }) => {
  if (id === "wa") return <Icon name="whatsapp" className="w-3.5 h-3.5 text-emerald-400 shrink-0" strokeWidth={1.9} />;
  if (id === "ig") return <Icon name="instagram" className="w-3.5 h-3.5 text-[#ee5532] shrink-0" strokeWidth={1.9} />;
  if (id !== "google") return <Icon name="barChart" className="w-3.5 h-3.5 text-amber-300/90 shrink-0" strokeWidth={1.9} />;
  return <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" aria-hidden="true"><path fill="#F4A261" d="M12 10.4v3.4h4.8c-.2 1.1-1.3 3.4-4.8 3.4-2.9 0-5.2-2.4-5.2-5.2s2.3-5.2 5.2-5.2c1.6 0 2.7.7 3.3 1.3l2.3-2.2C16.2 4.5 14.3 3.7 12 3.7 7.4 3.7 3.7 7.4 3.7 12s3.7 8.3 8.3 8.3c4.8 0 8-3.4 8-8.1 0-.6-.1-1-.2-1.4H12z" /></svg>;
};

/* ---------- Authentic iOS WhatsApp Dark Mode Primitives ---------- */
const WA_DOODLE_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='168' height='168' viewBox='0 0 168 168' fill='none' stroke='%23E9EDEF' stroke-opacity='0.048' stroke-width='1.15' stroke-linecap='round' stroke-linejoin='round'><path d='M18 22a9 9 0 1 1 5.2 8.2L17 32l1.4-4.2A9 9 0 0 1 18 22z'/><circle cx='66' cy='24' r='8'/><path d='M66 19.5V24l3 2'/><path d='M110 18h12v7a6 6 0 0 1-12 0zM122 20h2a2 2 0 0 1 0 4h-2M108 29h16'/><path d='M150 18a7 7 0 1 0 6 10.5 5.5 5.5 0 0 1-6-10.5z'/><path d='M36 58c3-4 9-1 9 4 0 4-5 7-9 10-4-3-9-6-9-10 0-5 6-8 9-4z'/><rect x='76' y='52' width='18' height='13' rx='2.5'/><circle cx='85' cy='58.5' r='3'/><path d='M81 52l1.2-2h5.6L89 52'/><path d='M124 52l3 6 6.5.9-4.7 4.5 1.1 6.4-5.9-3.1-5.9 3.1 1.1-6.4-4.7-4.5 6.5-.9z'/><path d='M156 58a5 5 0 0 1 10 0c0 4-5 9-5 9s-5-5-5-9z'/><circle cx='161' cy='58' r='1.5'/><path d='M16 96l15-6-5 15-3-6z'/><circle cx='60' cy='102' r='8'/><circle cx='57.5' cy='100' r='0.7' fill='%23E9EDEF' fill-opacity='0.06'/><circle cx='62.5' cy='100' r='0.7' fill='%23E9EDEF' fill-opacity='0.06'/><path d='M57 104.5c1.5 1.8 4.5 1.8 6 0'/><path d='M98 94v12a3 3 0 1 1-2-2.8V96l9-2.2v9.2a3 3 0 1 1-2-2.8V92z'/><path d='M138 92c-1 5 3 9 8 10M136 106h14M138 106a5 5 0 0 1 10 0'/><path d='M26 138c1.5 5 4.5 5.5 6 7l-1.8 2c-1.8-1-4.8-3.8-6-6.2-.9-1.8-1.4-4.1-.2-5.4l1.7-1.2 2.2 3.1z'/><path d='M68 134l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z'/><ellipse cx='108' cy='144' rx='9' ry='6'/><path d='M102 141h12M103 147h10'/><path d='M146 136h10v13h-10zM146 140h10M149 144h4'/></svg>`;
const WA_WALLPAPER_STYLE = { backgroundColor: "#0B141A", backgroundImage: `url("data:image/svg+xml,${WA_DOODLE_SVG}")`, backgroundSize: "168px 168px", backgroundRepeat: "repeat" };

const WaVerifiedBadge = ({ className = "w-3 h-3" }) => (
  <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true">
    <path fill="#00A884" d="M12 2l2.4 1.9 3.1-.1 1.1 2.9 2.7 1.5-.8 3L22 13.8l-2 2.3.1 3.1-2.9 1.1-1.5 2.7-3-.8L10.2 22l-2.3-2-3.1.1-1.1-2.9-2.7-1.5.8-3L2 10.2l2-2.3-.1-3.1 2.9-1.1L8.3 1l3 .8z" />
    <path fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="M7.8 12.4l2.8 2.8 5.6-5.8" />
  </svg>
);

const WaDoubleCheck = ({ className = "w-[13px] h-[9px]" }) => (
  <svg viewBox="0 0 18 11" className={`${className} text-[#53BDEB] shrink-0`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1 5.8L4.2 9 10.5 2.2M6.8 5.8L10 9 16.3 2.2" />
  </svg>
);

const WaTail = ({ role, isRtl, color }) => {
  const isStart = role === "guest";
  const flip = (isStart && isRtl) || (!isStart && !isRtl);
  const pos = (isStart && !isRtl) || (!isStart && isRtl) ? "-left-[7px]" : "-right-[7px]";
  return (
    <svg viewBox="0 0 8 13" aria-hidden="true" className={`pointer-events-none absolute top-0 ${pos} w-[8px] h-[13px] ${flip ? "-scale-x-100" : ""}`}>
      <path d="M8 0H1.6C.4 0-.2 1.4.6 2.3L8 12.5V0z" fill={color} />
    </svg>
  );
};

const WaLockIcon = ({ className = "w-2.5 h-2.5" }) => (
  <svg viewBox="0 0 16 16" className={`${className} text-[#FFD279] shrink-0`} fill="currentColor" aria-hidden="true">
    <path d="M11.5 7V5a3.5 3.5 0 0 0-7 0v2H4a1 1 0 0 0-1 1v5.5a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1h-.5zm-5.5 0V5a2 2 0 1 1 4 0v2H6z" />
  </svg>
);

const WaHeaderActions = ({ compact = false }) => (
  <div className={`flex items-center ${compact ? "gap-2.5" : "gap-3.5"} text-[#E9EDEF] shrink-0`} aria-hidden="true">
    <svg viewBox="0 0 24 24" className={compact ? "w-[14px] h-[14px]" : "w-[17px] h-[17px]"} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.5" y="6" width="13.5" height="12" rx="2.5" /><path d="M16 10.5l5-3v9l-5-3z" />
    </svg>
    <svg viewBox="0 0 24 24" className={compact ? "w-[13px] h-[13px]" : "w-[15.5px] h-[15.5px]"} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5.5 4h3.2l1.8 4.6-2.2 1.4a11 11 0 0 0 5.7 5.7l1.4-2.2L20 15.3v3.2a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3.5 6.2 2 2 0 0 1 5.5 4z" />
    </svg>
  </div>
);

const WaStickerIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" className={`${className} text-[#8696A0] shrink-0`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 21H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v7l-7 7z" /><path d="M14 21v-5a2 2 0 0 1 2-2h5" />
  </svg>
);

const WaCameraIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 18.5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2h3.2l1.6-2.2h6.4l1.6 2.2H20a2 2 0 0 1 2 2z" /><circle cx="12" cy="13.5" r="3.6" />
  </svg>
);

const WaMicIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="9" y="2.5" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
  </svg>
);

const WaSendIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M3.4 20.4l17.45-7.48a1 1 0 0 0 0-1.84L3.4 3.6a.993.993 0 0 0-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91z" />
  </svg>
);

const WaIosStatusIcons = ({ compact = false }) => (
  <div className={`flex items-center ${compact ? "gap-[4px]" : "gap-[5px]"} pe-0.5`} aria-hidden="true">
    <span className={`flex items-end gap-[1.3px] ${compact ? "h-[8.5px]" : "h-[9.5px]"}`}>{["h-[3.2px]", "h-[5px]", "h-[6.8px]", "h-[8.5px]"].map((h) => <span key={h} className={`w-[2px] ${h} rounded-[0.5px] bg-white/95`} />)}</span>
    <svg viewBox="0 0 16 12" className={compact ? "w-[11px] h-[9px] text-white/95" : "w-[12.5px] h-[10px] text-white/95"} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round"><path d="M1.5 3.8a10.2 10.2 0 0 1 13 0M4.2 6.6a6.4 6.4 0 0 1 7.6 0" /><circle cx="8" cy="9.6" r="0.9" fill="currentColor" stroke="none" /></svg>
    <span className="flex items-center"><span className={`${compact ? "w-[17px] h-[8.5px]" : "w-[20px] h-[10px]"} rounded-[2.8px] border border-white/55 p-[1px] flex`}><span className="w-[84%] h-full rounded-[1.4px] bg-white/95" /></span><span className="w-[1.3px] h-[3.2px] rounded-r-[1px] bg-white/55 ms-[0.9px]" /></span>
  </div>
);

/** Realistic 3D extruded Grade 5 titanium iPhone / WhatsApp Business preview */
const HeroTiltedPhone = ({ phone, isRtl }) => {
  const stageRef = useRef(null), rigRef = useRef(null), glareRef = useRef(null);
  const rotSide = isRtl ? "90deg" : "-90deg";
  const sidePos = isRtl ? "-right-[10px]" : "-left-[10px]";

  const handleMove = (e) => {
    const s = stageRef.current, r = rigRef.current;
    if (!s || !r || window.innerWidth < 768) return;
    const rect = s.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
    r.classList.add("is-tracking");
    r.style.setProperty("--ry", `${((isRtl ? -21 : 21) + nx * 6.5).toFixed(2)}deg`);
    r.style.setProperty("--rx", `${(2 - ny * 4.2).toFixed(2)}deg`);
    r.style.setProperty("--rz", `${((isRtl ? 6.8 : -6.8) + nx * 0.6).toFixed(2)}deg`);
    r.style.setProperty("--ty", `${(-3 + ny * 2).toFixed(1)}px`);
    if (glareRef.current) {
      glareRef.current.style.setProperty("--gx", `${((isRtl ? 72 : 28) + nx * 24).toFixed(1)}%`);
      glareRef.current.style.setProperty("--gy", `${(22 + ny * 26).toFixed(1)}%`);
      glareRef.current.style.setProperty("--ga", `${(122 + nx * 16).toFixed(1)}deg`);
    }
  };

  const handleLeave = () => {
    if (rigRef.current) {
      rigRef.current.classList.remove("is-tracking");
      ["--ry", "--rx", "--rz", "--ty"].forEach((p) => rigRef.current.style.removeProperty(p));
    }
    if (glareRef.current) ["--gx", "--gy", "--ga"].forEach((p) => glareRef.current.style.removeProperty(p));
  };

  return (
    <div ref={stageRef} onMouseMove={handleMove} onMouseLeave={handleLeave} className="relative flex flex-col items-center justify-center shrink-0 mx-auto lg:mx-0 py-6 lg:py-0 lg:w-[258px] xl:w-[288px] 2xl:w-[316px] lg:h-[460px] xl:h-[498px] 2xl:h-[536px] select-none">
      {/* Ember spill & grounded contact shadow */}
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 w-[310px] h-[165px] rounded-full blur-2xl opacity-65" style={{ background: "radial-gradient(ellipse, rgba(238,85,50,0.46) 0%, rgba(125,52,34,0.24) 48%, transparent 78%)" }} />
      <div aria-hidden="true" className={`pointer-events-none absolute -bottom-1 w-[238px] h-[32px] rounded-full blur-xl opacity-90 left-1/2 ${isRtl ? "-translate-x-[60%] rotate-[6.8deg]" : "-translate-x-[40%] -rotate-[6.8deg]"}`} style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.56) 52%, transparent 78%)" }} />

      <div className={`relative z-10 ${isRtl ? "rgp-phone-stage-rtl lg:-translate-x-[6px]" : "rgp-phone-stage lg:translate-x-[6px]"} lg:-translate-y-[7px] xl:-translate-y-[8px] 2xl:-translate-y-[9px]`}>
        <div ref={rigRef} className={`relative rgp-phone-rig ${isRtl ? "rgp-tilt-phone-rtl" : "rgp-tilt-phone"}`}>
          <div className="relative w-[256px] sm:w-[266px] lg:w-[228px] xl:w-[248px] 2xl:w-[272px] h-[496px] sm:h-[514px] lg:h-[434px] xl:h-[468px] 2xl:h-[508px] rgp-preserve-3d">
            {/* 24-slice Grade 5 titanium body + seamless brushed rails & extruded 3D buttons */}
            <div aria-hidden="true" className="hidden md:block absolute inset-0 rgp-preserve-3d pointer-events-none">
              {CHASSIS_SLICES.map(({ z, inset, radius, bg, ba }) => (
                <div key={z} className="absolute" style={{ inset: `${inset}px`, borderRadius: `${radius}px`, backgroundImage: `${BRUSH}, ${bg}`, border: `1px solid rgba(255,255,255,${ba})`, transform: `translateZ(${z}px)`, backfaceVisibility: "hidden" }} />
              ))}
              <div className="absolute" style={{ inset: "1px", borderRadius: "41px", background: "#08090b", transform: `translateZ(-${CHASSIS_DEPTH}px)`, boxShadow: "0 32px 86px rgba(0,0,0,0.94)", backfaceVisibility: "hidden" }} />

              {/* Seamless continuous side rail (eliminates corner-slice banding on straight edge) */}
              <div
                className={`absolute top-[41.5px] bottom-[41.5px] ${isRtl ? "right-0" : "left-0"}`}
                style={{
                  width: RAIL_DEPTH,
                  ...(isRtl ? { right: -RAIL_DEPTH / 2 } : { left: -RAIL_DEPTH / 2 }),
                  backgroundImage: `linear-gradient(${isRtl ? "270deg" : "90deg"}, rgba(0,0,0,0.48) 0%, rgba(255,255,255,0.2) 6%, rgba(0,0,0,0.18) 12%, transparent 24%, transparent 78%, rgba(255,255,255,0.18) 90%, rgba(255,255,255,0.34) 97%, rgba(0,0,0,0.25) 100%), ${BRUSH}, ${SIDE_RAIL_BG}`,
                  transform: `translateX(${isRtl ? "0.28px" : "-0.28px"}) translateZ(-${HALF_DEPTH}px) rotateY(${rotSide})`,
                  backfaceVisibility: "hidden",
                }}
              />

              {/* Seamless top rail (visible when mouse tilts upward) */}
              <div
                className="absolute top-0 left-[41.5px] right-[41.5px]"
                style={{
                  height: RAIL_DEPTH,
                  top: -RAIL_DEPTH / 2,
                  backgroundImage: `linear-gradient(0deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0.12) 10%, transparent 26%, transparent 82%, rgba(0,0,0,0.42) 100%), ${BRUSH_H}, linear-gradient(90deg,#5b5f69 0%,#3c4049 28%,#505460 55%,#272930 82%,#464a55 100%)`,
                  transform: `translateY(-0.28px) translateZ(-${HALF_DEPTH}px) rotateX(90deg)`,
                  backfaceVisibility: "hidden",
                }}
              >
                <span className="absolute top-0 bottom-0 right-[22%] w-[2.6px] bg-[#121317] border-x border-white/[0.08]" />
              </div>

              {/* Polymer antenna breaks flush across the full titanium side rail */}
              {["top-[11.2%]", "bottom-[11.2%]"].map((pos) => (
                <div
                  key={pos}
                  className={`absolute ${pos} h-[2.8px] ${sidePos} bg-[#121317] border-y border-white/[0.09]`}
                  style={{
                    width: RAIL_DEPTH,
                    ...(isRtl ? { right: -RAIL_DEPTH / 2 } : { left: -RAIL_DEPTH / 2 }),
                    transform: `translateX(${isRtl ? "0.34px" : "-0.34px"}) translateZ(-${HALF_DEPTH}px) rotateY(${rotSide})`,
                    backfaceVisibility: "hidden",
                  }}
                />
              ))}

              {/* Extruded 3D side buttons: Action + Volume (LTR) or Power + recessed Camera Control (RTL) */}
              {!isRtl
                ? LEFT_BUTTONS.map((btn) => <ChassisButton key={btn.id} side="left" {...btn} />)
                : (
                  <>
                    {RIGHT_BUTTONS.map((btn) => <ChassisButton key={btn.id} side="right" {...btn} />)}
                    {/* Flush recessed sapphire-crystal Camera Control button */}
                    <div className="absolute right-0 w-0 rgp-preserve-3d" style={{ top: "66.5%", height: "10.6%" }}>
                      <div
                        className="absolute top-0 bottom-0 rounded-full"
                        style={{
                          width: 8.6,
                          left: -4.3,
                          background: "#08090c",
                          boxShadow: "0 0 0 0.9px rgba(255,255,255,0.28), inset 0 1px 2px rgba(0,0,0,0.95)",
                          transform: `translateX(0.35px) translateZ(-${HALF_DEPTH}px) rotateY(90deg)`,
                          backfaceVisibility: "hidden",
                        }}
                      />
                      <div
                        className="absolute rounded-full"
                        style={{
                          top: 1.1,
                          bottom: 1.1,
                          width: 6.4,
                          left: -3.2,
                          background: "linear-gradient(180deg,#303748 0%,#10131a 30%,#232937 54%,#07080b 84%,#1f2533 100%)",
                          boxShadow: "inset 0 1px 0.8px rgba(180,205,255,0.34), inset 0 -1px 0.8px rgba(255,255,255,0.12)",
                          transform: `translateX(0.42px) translateZ(-${HALF_DEPTH}px) rotateY(90deg)`,
                          backfaceVisibility: "hidden",
                        }}
                      />
                    </div>
                  </>
                )}

              {/* Seamless bottom rail: antenna bands, acoustic grilles, pentalobe screws & machined USB-C */}
              <div
                className="absolute left-[41.5px] right-[41.5px] flex items-center justify-center gap-2"
                style={{
                  height: RAIL_DEPTH,
                  bottom: -RAIL_DEPTH / 2,
                  backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.12) 10%, transparent 26%, rgba(238,85,50,0.15) 80%, rgba(0,0,0,0.44) 100%), ${BRUSH_H}, linear-gradient(90deg,#33211b 0%,#261d1a 18%,#3a3d46 42%,#24262c 68%,#33211b 100%)`,
                  transform: `translateY(0.28px) translateZ(-${HALF_DEPTH}px) rotateX(-90deg)`,
                  backfaceVisibility: "hidden",
                }}
              >
                <span className="absolute top-0 bottom-0 left-[4px] w-[2.6px] bg-[#111216] border-x border-white/[0.08]" />
                <div className="flex items-center gap-[3.8px]">{[0, 1, 2].map((i) => <span key={i} className="w-[3.2px] h-[3.2px] rounded-full bg-[#040405] shadow-[inset_0_1px_1.2px_rgba(0,0,0,0.95),0_0.6px_0_rgba(255,255,255,0.22)]" />)}</div>
                <span className="w-[3.1px] h-[3.1px] rounded-full bg-[#454852] border border-black/85 shadow-[inset_0_0_1px_rgba(0,0,0,0.9)] flex items-center justify-center"><span className="w-[1px] h-[1px] rounded-full bg-[#09090b]" /></span>
                <div className="w-[31px] h-[9.2px] rounded-full bg-[#030304] flex items-center justify-center" style={{ boxShadow: "0 0 0 0.9px rgba(255,255,255,0.2), inset 0 1.4px 2.2px rgba(0,0,0,0.98)" }}><span className="w-[20px] h-[2.4px] rounded-full bg-gradient-to-b from-[#666b78] to-[#282b33]" /></div>
                <span className="w-[3.1px] h-[3.1px] rounded-full bg-[#454852] border border-black/85 shadow-[inset_0_0_1px_rgba(0,0,0,0.9)] flex items-center justify-center"><span className="w-[1px] h-[1px] rounded-full bg-[#09090b]" /></span>
                <div className="flex items-center gap-[3.8px]">{[0, 1, 2, 3, 4].map((i) => <span key={i} className="w-[3.2px] h-[3.2px] rounded-full bg-[#040405] shadow-[inset_0_1px_1.2px_rgba(0,0,0,0.95),0_0.6px_0_rgba(255,255,255,0.22)]" />)}</div>
                <span className="absolute top-0 bottom-0 right-[4px] w-[2.6px] bg-[#111216] border-x border-white/[0.08]" />
              </div>
            </div>

            {/* Concentric chamfer lip -> ceramic shield -> OLED display */}
            <div className="relative w-full h-full rounded-[42px] p-[2.5px] shadow-[0_26px_70px_rgba(0,0,0,0.88)]" style={{ background: "linear-gradient(148deg,#7b7f8a 0%,#34363e 20%,#1b1c21 48%,#3c3f48 72%,#754534 94%,#2d2320 100%)", backfaceVisibility: "hidden" }}>
              <div className="relative w-full h-full rounded-[39.5px] bg-[#040405] p-[4.5px] overflow-hidden" style={{ boxShadow: "inset 0 0 0 0.8px rgba(255,255,255,0.09)" }}>
                <div className="relative w-full h-full rounded-[35px] bg-[#0B141A] flex flex-col overflow-hidden">
                  {/* iOS Status bar + Dynamic Island */}
                  <div className="relative flex items-center justify-between px-5 pt-[12px] pb-[7px] text-[10.5px] font-semibold tracking-[-0.01em] text-white/95 bg-[#161E23]">
                    <span dir="ltr" className="tabular-nums ps-0.5">9:41</span>
                    <div aria-hidden="true" className="absolute top-[7px] left-1/2 -translate-x-1/2 w-[74px] h-[21px] rounded-full bg-black flex items-center justify-between px-[7px]" style={{ boxShadow: "0 0 0 0.6px rgba(255,255,255,0.08), inset 0 -0.6px 0.8px rgba(255,255,255,0.09)" }}>
                      <span className="w-[16px] h-[7px] rounded-full bg-[#090a0d] border border-white/[0.03]" />
                      <span className="relative w-[9.5px] h-[9.5px] rounded-full border border-[#1d2333] flex items-center justify-center" style={{ background: "radial-gradient(circle at 38% 35%,#2a4d8f 0%,#0d1a38 42%,#05070e 82%)", boxShadow: "inset 0 0 2px rgba(92,155,230,0.45)" }}>
                        <span className="w-[2.2px] h-[2.2px] rounded-full bg-white/75 -translate-x-[1.2px] -translate-y-[1.2px]" />
                      </span>
                    </div>
                    <WaIosStatusIcons compact />
                  </div>

                  {/* Authentic iOS WhatsApp Business header */}
                  <div className="flex items-center justify-between gap-2 px-2.5 py-[7px] bg-[#161E23] border-b border-white/[0.06]">
                    <div className="flex items-center gap-1 min-w-0">
                      <div className="flex items-center text-[#E9EDEF] shrink-0">
                        <Icon name={isRtl ? "chevronRight" : "chevronLeft"} className="w-[17px] h-[17px]" strokeWidth={2.2} />
                        <span className="text-[11px] font-medium -ms-1 tabular-nums" dir="ltr">3</span>
                      </div>
                      <span className="w-[29px] h-[29px] xl:w-[31px] xl:h-[31px] rounded-full bg-[var(--accent-terracotta)] border border-white/[0.12] text-white flex items-center justify-center font-display text-[19px] leading-none pt-0.5 shrink-0 ms-1">b</span>
                      <div className="min-w-0 leading-tight ms-1">
                        <div className="flex items-center gap-1 min-w-0">
                          <span className="text-[11.5px] xl:text-[12px] font-semibold text-[#E9EDEF] truncate">{phone.headerTitle}</span>
                          <WaVerifiedBadge className="w-[11.5px] h-[11.5px]" />
                        </div>
                        <div className="text-[8.5px] text-[#8696A0] truncate">{phone.headerSub}</div>
                      </div>
                    </div>
                    <WaHeaderActions compact />
                  </div>

                  {/* Authentic dark doodle wallpaper + WhatsApp bubbles */}
                  <div className="flex-1 px-2.5 pt-2.5 pb-2 flex flex-col justify-start gap-[7px] relative overflow-hidden" style={WA_WALLPAPER_STYLE}>
                    <div className="mx-auto rounded-md bg-[#182229] px-2 py-[2px] text-[7.5px] font-medium text-[#8696A0] shadow-[0_1px_0.5px_rgba(0,0,0,0.3)]">{phone.today}</div>
                    <div className="mx-auto max-w-[92%] rounded-md bg-[#182229]/95 px-2 py-1 text-[6.8px] leading-[1.3] text-[#FFD279]/90 text-center flex items-center justify-center gap-1 shadow-[0_1px_0.5px_rgba(0,0,0,0.28)]">
                      <WaLockIcon className="w-[7px] h-[7px]" /><span>{phone.encrypted}</span>
                    </div>

                    <div className="relative z-10 flex justify-start mt-0.5">
                      <div className={`relative max-w-[87%] rounded-[9px] ${isRtl ? "rounded-tr-none" : "rounded-tl-none"} bg-[#202C33] px-[9px] py-[6px] shadow-[0_1px_0.5px_rgba(0,0,0,0.38)]`}>
                        <WaTail role="guest" isRtl={isRtl} color="#202C33" />
                        <div className="flow-root text-[9.8px] xl:text-[10.3px] 2xl:text-[10.8px] leading-[1.36] text-[#E9EDEF]">
                          <span className={`${isRtl ? "float-left mr-2" : "float-right ml-2"} mt-[5px] text-[7.5px] text-[#8696A0] leading-none tabular-nums whitespace-nowrap`} dir="ltr">{phone.guestTime}</span>
                          <span>{phone.guestMsg}</span>
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 flex justify-end">
                      <div className={`relative max-w-[90%] rounded-[9px] ${isRtl ? "rounded-tl-none" : "rounded-tr-none"} bg-[#005C4B] px-[9px] py-[6px] shadow-[0_1px_0.5px_rgba(0,0,0,0.4)]`}>
                        <WaTail role="bot" isRtl={isRtl} color="#005C4B" />
                        <div className="flow-root text-[9.8px] xl:text-[10.3px] 2xl:text-[10.8px] leading-[1.38] text-[#E9EDEF]">
                          <span className={`${isRtl ? "float-left mr-1.5" : "float-right ml-1.5"} mt-[5px] inline-flex items-center gap-[3px] text-[7.5px] text-white/65 leading-none tabular-nums whitespace-nowrap`} dir="ltr">
                            <span>{phone.botTime}</span><WaDoubleCheck className="w-[11.5px] h-[8px]" />
                          </span>
                          <span>{phone.botMsg}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Authentic iOS WhatsApp composer + Home indicator */}
                  <div className="px-2 pt-[6px] pb-[7px] bg-[#161E23] border-t border-white/[0.05]">
                    <div className="flex items-center gap-1.5">
                      <span aria-hidden="true" className="text-[#E9EDEF] text-[20px] font-light leading-none px-0.5 select-none">+</span>
                      <div className="flex-1 h-[26px] rounded-full bg-[#2A3942] px-2.5 flex items-center justify-between gap-1.5 text-[9.5px] text-[#8696A0]">
                        <span className="truncate">{phone.placeholder}</span>
                        <WaStickerIcon className="w-[13px] h-[13px]" />
                      </div>
                      <span className="text-[#E9EDEF] px-0.5"><WaCameraIcon className="w-[15px] h-[15px]" /></span>
                      <span className="text-[#E9EDEF] pe-0.5"><WaMicIcon className="w-[15px] h-[15px]" /></span>
                    </div>
                    <div aria-hidden="true" className="flex justify-center pt-[7px]"><span className="w-[82px] h-[3.5px] rounded-full bg-white/80" /></div>
                  </div>
                </div>

                {/* Fresnel glare & edge reflection */}
                <div ref={glareRef} aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[39.5px] z-40 rgp-glass-glare" />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[39.5px] z-40" style={{ boxShadow: "inset 1.2px 1.2px 0 rgba(255,255,255,0.22), inset -1.2px -1.2px 0 rgba(238,85,50,0.16), inset 0 -18px 34px rgba(0,0,0,0.22)" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/** Right-column 3 stacked dark-glass telemetry cards (text-hugging intrinsic width) */
const HeroSpecsStack = ({ hero: { impactCard, streamCard, stackCard } }) => {
  const hdr = (kicker, badge, ember = true, dot = false) => (
    <div className="flex items-center justify-between gap-3 pb-1.5 mb-1.5 border-b border-white/[0.085]">
      <span className="text-[8.5px] xl:text-[9px] uppercase tracking-[0.09em] xl:tracking-[0.12em] text-[#adb2bc] font-medium lg:whitespace-nowrap">{kicker}</span>
      <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[7.5px] xl:text-[8px] uppercase tracking-[0.1em] font-semibold whitespace-nowrap shrink-0 border backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] ${ember ? "bg-[#7d3422]/28 border-[var(--accent-ember)]/45 text-[#ffb39c]" : "bg-white/[0.07] border-white/[0.16] text-[#e6e7eb]"}`}>
        {dot && <span className="w-1 h-1 rounded-full bg-[var(--accent-ember)] shadow-[0_0_6px_rgba(238,85,50,0.85)]" />}{badge}
      </span>
    </div>
  );

  return (
    <div className="relative isolate w-full max-w-[388px] lg:w-fit lg:max-w-[420px] mx-auto lg:mx-0 lg:h-[460px] xl:h-[498px] 2xl:h-[536px] flex flex-col justify-between gap-2.5 xl:gap-3">
      {/* Localized ambient refraction orbs behind the frosted card stack */}
      <div aria-hidden="true" className="pointer-events-none absolute -inset-6 -z-10">
        <span className="absolute -top-2 -end-2 w-48 h-48 rounded-full blur-3xl opacity-90" style={{ background: "radial-gradient(circle, rgba(238,85,50,0.24) 0%, rgba(125,52,34,0.12) 48%, transparent 74%)" }} />
        <span className="absolute top-1/3 -start-6 w-44 h-44 rounded-full blur-3xl opacity-80" style={{ background: "radial-gradient(circle, rgba(168,182,224,0.14) 0%, transparent 72%)" }} />
        <span className="absolute bottom-2 end-4 w-52 h-40 rounded-full blur-3xl opacity-85" style={{ background: "radial-gradient(circle, rgba(218,96,60,0.18) 0%, transparent 72%)" }} />
      </div>

      {/* Card 1: Pack Snapshot + Ember Sparkline */}
      <div className="rgp-stat-card rounded-xl p-3 xl:p-3.5 relative overflow-hidden flex flex-col justify-between lg:flex-[1.34]">
        {hdr(impactCard.kicker, impactCard.badge, true, true)}
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2.5 xl:gap-3.5 mb-1.5">
          <div className="shrink-0 pe-0.5">
            <div className="text-[25px] xl:text-[29px] 2xl:text-[32px] font-semibold leading-none tracking-tight text-[var(--accent-ember)] tabular-nums" style={{ textShadow: "0 0 22px rgba(238,85,50,0.34)" }} dir="ltr">{impactCard.bigStat}</div>
            <div className="text-[9.5px] xl:text-[10px] text-[#c8ccd4] mt-1 font-medium whitespace-nowrap">{impactCard.bigStatSub}</div>
          </div>
          <ul className="space-y-1 min-w-0 border-s border-white/[0.11] ps-3 text-[10px] xl:text-[10.5px] leading-[1.3] text-[#e0e3e9]">
            {impactCard.bullets.map((b) => <li key={b} className="flex items-start gap-1.5 lg:whitespace-nowrap"><span className="w-1 h-1 rounded-full bg-[var(--accent-ember)]/85 mt-[5px] shrink-0" /><span>{b}</span></li>)}
          </ul>
        </div>
        <div className="relative rounded-lg bg-black/20 border border-white/[0.09] backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.07),inset_0_8px_20px_rgba(0,0,0,0.38)] px-1.5 pt-1 pb-1 overflow-hidden">
          <div className="absolute top-1 z-10 rounded-md bg-[#14151a]/62 backdrop-blur-md border border-white/[0.18] px-2 py-0.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_20px_rgba(0,0,0,0.6)] pointer-events-none text-center whitespace-nowrap" style={{ left: "66%", transform: "translateX(-50%)" }}>
            <div className="text-[8.5px] xl:text-[9px] font-semibold text-white leading-tight">{impactCard.chartCallout}</div>
            <div className="text-[6.8px] xl:text-[7.2px] text-[#adb2bc] leading-tight">{impactCard.chartCalloutSub}</div>
          </div>
          <div className="relative w-full h-[64px] xl:h-[70px] 2xl:h-[76px]">
            <svg viewBox="0 0 280 78" preserveAspectRatio="none" className="w-full h-full block" aria-hidden="true">
              <defs>
                <linearGradient id="heroEmberArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ee5532" stopOpacity="0.36" /><stop offset="72%" stopColor="#7d3422" stopOpacity="0.11" /><stop offset="100%" stopColor="#12100f" stopOpacity="0" /></linearGradient>
                <filter id="heroLineGlow" x="-10%" y="-20%" width="120%" height="140%"><feDropShadow dx="0" dy="0" stdDeviation="2.4" floodColor="#ee5532" floodOpacity="0.65" /></filter>
              </defs>
              {[26, 48, 70].map((y, i) => <line key={y} x1="0" y1={y} x2="280" y2={y} stroke={`rgba(255,255,255,${i === 2 ? 0.065 : 0.045})`} strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
              {[70, 140, 210].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="74" stroke="rgba(255,255,255,0.03)" strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
              <path d="M4 74L4 68C42 65,76 68,112 59C148 50,174 44,202 47C226 50,252 37,276 22L276 74Z" fill="url(#heroEmberArea)" />
              <path d="M4 68C42 65,76 68,112 59C148 50,174 44,202 47C226 50,252 37,276 22" fill="none" stroke="#ee5532" strokeWidth="2.1" strokeLinecap="round" vectorEffect="non-scaling-stroke" filter="url(#heroLineGlow)" />
            </svg>
            <span aria-hidden="true" className="pointer-events-none absolute w-[6px] h-[6px] rounded-full bg-[#ff9b80] border-[1.4px] border-[#ee5532] -translate-x-1/2 -translate-y-1/2 shadow-[0_0_8px_rgba(238,85,50,0.75)]" style={{ left: "72.14%", top: "60.26%" }} />
            <span aria-hidden="true" className="pointer-events-none absolute w-[7px] h-[7px] rounded-full bg-[#ffe1d6] border-[1.5px] border-[#ee5532] -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_rgba(238,85,50,0.85)]" style={{ left: "98.57%", top: "28.21%" }} />
          </div>
        </div>
        <div className="mt-1.5 text-[8.5px] xl:text-[9px] text-[#8d929c] leading-tight lg:whitespace-nowrap">{impactCard.footnote}</div>
      </div>

      {/* Card 2: Live Activity Stream */}
      <div className="rgp-stat-card rounded-xl p-3 xl:p-3.5 flex flex-col justify-between lg:flex-1">
        {hdr(streamCard.kicker, streamCard.badge, false)}
        <ul className="divide-y divide-white/[0.06]">
          {streamCard.rows.map((row, idx) => (
            <li key={row.time} className="grid grid-cols-[50px_8px_minmax(0,1fr)] lg:grid-cols-[50px_8px_auto] xl:grid-cols-[54px_8px_auto] items-center gap-2 py-[4px] xl:py-[4.5px] 2xl:py-[5.5px] px-1 -mx-1 rounded-md hover:bg-white/[0.045] transition-colors">
              <span className="text-[8.5px] xl:text-[9px] font-mono text-[#9499a5] tabular-nums whitespace-nowrap" dir="ltr">{row.time}</span>
              <span className={`w-1.5 h-1.5 rounded-full justify-self-center ${idx === 0 ? "bg-[var(--accent-ember)] shadow-[0_0_8px_rgba(238,85,50,0.85)]" : "bg-[#6b707b]"}`} />
              <span className="text-[10px] xl:text-[10.5px] 2xl:text-[11px] leading-snug text-[#eceef2] min-w-0 lg:whitespace-nowrap">{row.text}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Card 3: Integrates With Your Stack */}
      <div className="rgp-stat-card rounded-xl p-3 xl:p-3.5 flex flex-col justify-between lg:flex-[0.94]">
        {hdr(stackCard.kicker, stackCard.badge, true)}
        <div className="grid grid-cols-1 sm:grid-cols-[auto_auto] gap-1.5 xl:gap-2">
          {stackCard.chips.map((chip) => (
            <div key={chip.id} className="rounded-lg bg-white/[0.045] backdrop-blur-sm border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] px-2 xl:px-2.5 py-1.5 xl:py-[7px] flex items-center gap-1.5 text-[9px] xl:text-[10px] text-[#e8eaef] font-medium hover:border-white/[0.24] hover:bg-white/[0.09] transition-colors">
              <StackChipIcon id={chip.id} /><span className="sm:whitespace-nowrap">{chip.label}</span>
            </div>
          ))}
        </div>
        <div className="mt-1.5 pt-1.5 border-t border-white/[0.08] text-[8.5px] xl:text-[9px] text-[#8d929c] leading-tight lg:whitespace-nowrap">{stackCard.footnote}</div>
      </div>
    </div>
  );
};

/* ---------- Dark-Mode Bento Mockups (Section 02 — matches 46904.jpg) ---------- */
/** Realistic vector reviewer portrait with warm café bokeh + Google Local Guide badge */
const ReviewerPortraitAvatar = () => (
  <div className="relative w-7 h-7 shrink-0">
    <svg viewBox="0 0 40 40" className="w-7 h-7 rounded-full border border-white/[0.14] block" aria-hidden="true">
      <defs>
        <radialGradient id="grAv_bg" cx="30%" cy="22%" r="82%">
          <stop offset="0%" stopColor="#9c734c" />
          <stop offset="48%" stopColor="#4f3726" />
          <stop offset="100%" stopColor="#1e1510" />
        </radialGradient>
        <radialGradient id="grAv_skin" cx="42%" cy="34%" r="65%">
          <stop offset="0%" stopColor="#eab992" />
          <stop offset="68%" stopColor="#cb9067" />
          <stop offset="100%" stopColor="#a06843" />
        </radialGradient>
        <linearGradient id="grAv_shirt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3c4c5e" />
          <stop offset="100%" stopColor="#1b242f" />
        </linearGradient>
        <clipPath id="grAv_clip"><circle cx="20" cy="20" r="20" /></clipPath>
      </defs>
      <g clipPath="url(#grAv_clip)">
        <rect width="40" height="40" fill="url(#grAv_bg)" />
        <circle cx="9" cy="11" r="6" fill="#d9a56c" fillOpacity="0.24" />
        <circle cx="33" cy="16" r="5" fill="#f0c892" fillOpacity="0.16" />
        <path d="M5 42c1.8-9.5 7.5-14 15-14s13.2 4.5 15 14z" fill="url(#grAv_shirt)" />
        <path d="M15.8 28.2L20 33.4l4.2-5.2c-1.3.7-2.7 1-4.2 1s-2.9-.3-4.2-1z" fill="#e5d5c5" fillOpacity="0.88" />
        <rect x="16.8" y="23.2" width="6.4" height="6.8" rx="3" fill="#b47952" />
        <ellipse cx="12.2" cy="17.8" rx="1.8" ry="2.6" fill="#bc835c" />
        <ellipse cx="27.8" cy="17.8" rx="1.8" ry="2.6" fill="#b67b54" />
        <ellipse cx="20" cy="17" rx="7.6" ry="8.8" fill="url(#grAv_skin)" />
        <path d="M12.2 16.4c-.3-5.2 2.4-9.8 8-10 5.3-.2 8.2 3.8 7.6 9.8-.5-2.6-2.1-4.4-4.6-4.8-3.4-.5-5.8-.3-8.6 1.2-1.1.6-1.9 2.1-2.4 3.8z" fill="#211611" />
        <path d="M14.4 10.6c2.2-2 5.4-2.5 8.5-1.5" fill="none" stroke="#4d3528" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.65" />
        <path d="M15.2 15.8c.9-.6 2-.6 2.9-.1M21.9 15.7c.9-.5 2-.5 2.9.1" fill="none" stroke="#301f17" strokeWidth="0.95" strokeLinecap="round" />
        <circle cx="16.9" cy="17.4" r="0.95" fill="#1e1410" />
        <circle cx="23.1" cy="17.4" r="0.95" fill="#1e1410" />
        <circle cx="17.2" cy="17.1" r="0.3" fill="#ffffff" />
        <circle cx="23.4" cy="17.1" r="0.3" fill="#ffffff" />
        <path d="M19.8 18.2l-.3 2.5c0 .4.4.6.8.5" fill="none" stroke="#9e6742" strokeWidth="0.7" strokeLinecap="round" />
        <path d="M17.6 22.3c1.5 1.1 3.3 1.1 4.8 0" fill="none" stroke="#854b35" strokeWidth="0.95" strokeLinecap="round" />
      </g>
    </svg>
    <span aria-hidden="true" className="absolute -bottom-0.5 -end-0.5 w-3 h-3 rounded-full bg-[#E37400] border-[1.4px] border-[#202124] flex items-center justify-center">
      <svg viewBox="0 0 12 12" className="w-[7px] h-[7px] text-white" fill="currentColor">
        <path d="M6 1l1.4 3.1 3.4.3-2.5 2.3.7 3.3L6 8.3 3 10l.7-3.3L1.2 4.4l3.4-.3z" />
      </svg>
    </span>
  </div>
);

/** Daily order volume histogram for MonthlyAnalyticsMockup (sits softly along the baseline) */
const MA_DAILY_BARS = [7, 9, 8, 12, 18, 22, 14, 8, 11, 13, 19, 25, 16, 10, 12, 16, 22, 27, 19, 13];

const WhatsAppPhoneMockup = ({ m, isRtl }) => (
  <div className="relative flex flex-col sm:flex-row justify-end items-center sm:items-end self-end pt-2 xl:pt-0 w-full sm:w-auto shrink-0">
    <div className={`relative z-20 flex flex-row sm:flex-col flex-wrap gap-2 mb-2.5 sm:mb-4 ${isRtl ? "sm:-ms-5 items-end sm:items-start" : "sm:-me-5 items-start sm:items-end"}`}>
      <span className="rgp-glass-pill inline-flex items-center gap-1.5 rounded-full border border-[var(--border-orbit)] px-3 py-1.5 text-[11px] font-semibold text-[var(--text-primary)] shadow-[0_12px_28px_rgba(0,0,0,0.75)] whitespace-nowrap transition-transform duration-300 group-hover:-translate-y-0.5"><span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ember)]" />{m.waPill1}</span>
      <span className="rgp-glass-pill inline-flex items-center rounded-full border border-[var(--border-subtle)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] shadow-[0_12px_28px_rgba(0,0,0,0.75)] whitespace-nowrap transition-transform duration-300 group-hover:-translate-y-0.5">{m.waPill2}</span>
    </div>

    {/* Realistic titanium iPhone top crop running authentic iOS WhatsApp Business dark mode */}
    <div className="relative z-10 w-[222px] sm:w-[238px] rounded-t-[30px] p-[2.5px] pb-0 shadow-[0_26px_65px_rgba(0,0,0,0.92)] transition-transform duration-500 group-hover:-translate-y-1.5" style={{ background: "linear-gradient(155deg,#6f7480 0%,#30333b 22%,#1b1c21 52%,#3c3f48 76%,#754534 96%,#2b2220 100%)" }}>
      <div className="w-full rounded-t-[27.5px] bg-[#040405] p-[4px] pb-0 overflow-hidden" style={{ boxShadow: "inset 0 0 0 0.7px rgba(255,255,255,0.08)" }}>
        <div className="w-full rounded-t-[23.5px] bg-[#0B141A] overflow-hidden flex flex-col">
          {/* iOS Status bar + Dynamic Island */}
          <div className="relative flex items-center justify-between px-4 pt-[7px] pb-[4px] text-[8.5px] font-semibold tracking-[-0.01em] text-white/95 bg-[#161E23]">
            <span dir="ltr" className="tabular-nums ps-0.5">9:41</span>
            <div aria-hidden="true" className="absolute top-[5px] left-1/2 -translate-x-1/2 w-[52px] h-[14px] rounded-full bg-black flex items-center justify-between px-[5px]" style={{ boxShadow: "0 0 0 0.5px rgba(255,255,255,0.08)" }}>
              <span className="w-[10px] h-[4.5px] rounded-full bg-[#090a0d]" />
              <span className="w-[6.5px] h-[6.5px] rounded-full border border-[#1d2333]" style={{ background: "radial-gradient(circle at 38% 35%,#2a4d8f 0%,#0d1a38 45%,#05070e 85%)" }} />
            </div>
            <WaIosStatusIcons compact />
          </div>

          {/* Authentic iOS WhatsApp Business header */}
          <div className="flex items-center justify-between gap-1.5 px-2 py-[5px] bg-[#161E23] border-b border-white/[0.06]">
            <div className="flex items-center gap-0.5 min-w-0">
              <div className="flex items-center text-[#E9EDEF] shrink-0">
                <Icon name={isRtl ? "chevronRight" : "chevronLeft"} className="w-[13px] h-[13px]" strokeWidth={2.3} />
                <span className="text-[8.5px] font-medium -ms-0.5 tabular-nums" dir="ltr">2</span>
              </div>
              <span className="w-[22px] h-[22px] rounded-full bg-gradient-to-br from-[#9a3e25] to-[#5a2113] border border-white/[0.14] text-white flex items-center justify-center font-display text-[15px] leading-none pt-0.5 shrink-0 ms-1">b</span>
              <div className="min-w-0 leading-tight ms-1">
                <div className="flex items-center gap-0.5 min-w-0">
                  <span className="text-[9.5px] font-semibold text-[#E9EDEF] truncate">{m.waTitle}</span>
                  <WaVerifiedBadge className="w-[9.5px] h-[9.5px]" />
                </div>
                <div className="text-[7px] text-[#8696A0] truncate">{m.waSub}</div>
              </div>
            </div>
            <WaHeaderActions compact />
          </div>

          {/* Authentic dark doodle wallpaper + alternating incoming/outgoing WhatsApp bubbles */}
          <div className="px-2 pt-[6px] pb-[6px] flex flex-col gap-[4.5px] relative overflow-hidden" style={WA_WALLPAPER_STYLE}>
            {/* Msg 1 — Guest incoming */}
            <div className="relative z-10 flex justify-start">
              <div className={`relative max-w-[82%] rounded-[7px] ${isRtl ? "rounded-tr-none" : "rounded-tl-none"} bg-[#202C33] px-[7px] py-[3.5px] shadow-[0_1px_0.5px_rgba(0,0,0,0.4)]`}>
                <WaTail role="guest" isRtl={isRtl} color="#202C33" />
                <div className="flow-root text-[8.5px] leading-[1.3] text-[#E9EDEF]">
                  <span className={`${isRtl ? "float-left mr-1.5" : "float-right ml-1.5"} mt-[4px] text-[6.2px] text-[#8696A0] leading-none tabular-nums whitespace-nowrap`} dir="ltr">6:51 pm</span>
                  <span>{m.waMsg1}</span>
                </div>
              </div>
            </div>

            {/* Msg 2 — Bot outgoing */}
            <div className="relative z-10 flex justify-end">
              <div className={`relative max-w-[88%] rounded-[7px] ${isRtl ? "rounded-tl-none" : "rounded-tr-none"} bg-[#005C4B] px-[7px] py-[3.5px] shadow-[0_1px_0.5px_rgba(0,0,0,0.42)]`}>
                <WaTail role="bot" isRtl={isRtl} color="#005C4B" />
                <div className="flow-root text-[8.2px] leading-[1.3] text-[#E9EDEF]">
                  <span className={`${isRtl ? "float-left mr-1" : "float-right ml-1"} mt-[4px] inline-flex items-center gap-[2px] text-[6.2px] text-white/65 leading-none tabular-nums whitespace-nowrap`} dir="ltr">
                    <span>6:51 pm</span><WaDoubleCheck className="w-[9.5px] h-[6.5px]" />
                  </span>
                  <FormattedLines lines={m.waMsg2Lines} />
                </div>
              </div>
            </div>

            {/* Msg 3 — Guest incoming */}
            <div className="relative z-10 flex justify-start">
              <div className={`relative max-w-[86%] rounded-[7px] ${isRtl ? "rounded-tr-none" : "rounded-tl-none"} bg-[#202C33] px-[7px] py-[3.5px] shadow-[0_1px_0.5px_rgba(0,0,0,0.4)]`}>
                <WaTail role="guest" isRtl={isRtl} color="#202C33" />
                <div className="flow-root text-[8.3px] leading-[1.3] text-[#E9EDEF]">
                  <span className={`${isRtl ? "float-left mr-1.5" : "float-right ml-1.5"} mt-[4px] text-[6.2px] text-[#8696A0] leading-none tabular-nums whitespace-nowrap`} dir="ltr">6:52 pm</span>
                  <span>{m.waMsg3}</span>
                </div>
              </div>
            </div>

            {/* Msg 4 — Bot booking confirmation */}
            <div className="relative z-10 flex justify-end">
              <div className={`relative max-w-[91%] rounded-[7px] ${isRtl ? "rounded-tl-none" : "rounded-tr-none"} bg-[#005C4B] border border-[#00A884]/25 px-[7px] py-[4px] shadow-[0_1px_0.5px_rgba(0,0,0,0.42)]`}>
                <WaTail role="bot" isRtl={isRtl} color="#005C4B" />
                <div className="flex items-start gap-1">
                  <span className="w-[10.5px] h-[10.5px] rounded-full bg-[#00A884] text-[#052920] flex items-center justify-center shrink-0 mt-[1.5px]"><Icon name="check" className="w-[7px] h-[7px]" strokeWidth={3.2} /></span>
                  <div className="flow-root text-[8.1px] font-medium leading-[1.28] text-[#E9EDEF] min-w-0">
                    <span className={`${isRtl ? "float-left mr-1" : "float-right ml-1"} mt-[4px] inline-flex items-center gap-[2px] text-[6px] font-normal text-white/65 leading-none tabular-nums whitespace-nowrap`} dir="ltr">
                      <span>6:52 pm</span><WaDoubleCheck className="w-[9.5px] h-[6.5px]" />
                    </span>
                    <span>{m.waMsg4}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slim peeking iOS WhatsApp composer */}
          <div className="px-1.5 py-[4.5px] bg-[#161E23] border-t border-white/[0.06] flex items-center gap-1" aria-hidden="true">
            <span className="text-[#E9EDEF] text-[14px] font-light leading-none px-0.5">+</span>
            <div className="flex-1 h-[17px] rounded-full bg-[#2A3942] px-2 flex items-center justify-between text-[7.5px] text-[#8696A0]">
              <span>{isRtl ? "رسالة" : "Message"}</span>
              <WaStickerIcon className="w-[9.5px] h-[9.5px]" />
            </div>
            <span className="text-[#E9EDEF]/90 px-[1px]"><WaCameraIcon className="w-[10.5px] h-[10.5px]" /></span>
            <span className="text-[#E9EDEF]/90 pe-0.5"><WaMicIcon className="w-[10.5px] h-[10.5px]" /></span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const GoogleReviewMockup = ({ m, approved, onToggleApprove, isRtl = false }) => (
  <div className="relative flex flex-col items-end justify-center w-full sm:w-[205px] shrink-0 pt-2 sm:pt-0">
    <span className="mb-1.5 inline-flex items-center rounded-full bg-[var(--bg-elevated)] border border-[var(--border-orbit)] px-3 py-1 text-[10.5px] font-medium text-[var(--text-primary)] shadow-[0_10px_24px_rgba(0,0,0,0.65)] whitespace-nowrap transition-transform duration-300 group-hover:-translate-y-0.5">{m.reviewPill}</span>
    <div className="w-full rounded-[14px] bg-[#202124] border border-white/[0.11] p-2.5 shadow-[0_20px_46px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.06)] transition-transform duration-500 group-hover:-translate-y-1">
      {/* Authentic Google Business reviewer row */}
      <div className="flex items-start justify-between gap-1.5 mb-1.5">
        <div className="flex items-center gap-1.5 min-w-0">
          <ReviewerPortraitAvatar />
          <div className="min-w-0 leading-tight">
            <div className="text-[10px] font-semibold text-[#E8EAED] truncate">{isRtl ? "عمر م." : "Arjun M."}</div>
            <div className="text-[7.2px] text-[#9AA0A6] truncate">{isRtl ? "مرشد محلي · 42 تقييماً" : "Local Guide · 42 reviews"}</div>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0 pt-0.5">
          <svg viewBox="0 0 24 24" className="w-[14px] h-[14px] shrink-0" aria-hidden="true">
            <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.3 14.7 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z" />
            <path fill="#34A853" d="M3.5 7.7l3.2 2.3C7.6 7.8 9.6 6 12 6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.3 14.7 2.4 12 2.4c-3.7 0-6.9 2.1-8.5 5.3z" />
            <path fill="#FBBC05" d="M12 21.6c2.6 0 4.9-.9 6.5-2.4l-3-2.5c-.8.6-2 1-3.5 1-3.2 0-5.9-2.2-6.8-5.1l-3.3 2.5c1.6 3.8 5.4 6.5 10.1 6.5z" />
            <path fill="#4285F4" d="M21.2 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.5c-.3 1.2-1 2.2-2 2.9l3 2.5c1.7-1.6 2.7-4 2.7-7.7z" />
          </svg>
          <svg viewBox="0 0 16 16" className="w-2.5 h-2.5 text-[#9AA0A6]" fill="currentColor" aria-hidden="true">
            <circle cx="8" cy="3" r="1.25" /><circle cx="8" cy="8" r="1.25" /><circle cx="8" cy="13" r="1.25" />
          </svg>
        </div>
      </div>

      {/* Google gold star rating + timestamp + guest snippet */}
      <div className="flex items-center gap-1.5 mb-1">
        <div className="flex items-center gap-[1px] text-[#FBBC04]" aria-label="5 out of 5 stars">
          {[1, 2, 3, 4, 5].map((n) => <Icon key={n} name="starFilled" className="w-[10px] h-[10px]" />)}
        </div>
        <span className="text-[7.5px] text-[#9AA0A6]">{isRtl ? "منذ يومين" : "2 days ago"}</span>
      </div>
      <p className="text-[8.5px] text-[#E8EAED]/90 leading-snug mb-1.5 truncate">{isRtl ? "«طعام رائع وخدمة سريعة ودافئة!»" : "“Food & service were top notch!”"}</p>

      {/* Authentic owner response block with left accent rail */}
      <div className={`rounded-e-lg bg-[#292A2D]/90 border-s-[2px] ${approved ? "border-[#34A853]" : "border-[#8AB4F8]"} px-2 py-1.5 mb-2 transition-colors`}>
        <div className="flex items-center justify-between gap-1 mb-0.5">
          <span className={`text-[7.2px] font-semibold tracking-[0.06em] uppercase ${approved ? "text-[#81C995]" : "text-[#8AB4F8]"}`}>
            {isRtl ? `رد المالك · ${m.reviewDraftLabel}` : `Owner · ${m.reviewDraftLabel}`}
          </span>
          <span className={`w-1.5 h-1.5 rounded-full ${approved ? "bg-[#34A853]" : "bg-[#8AB4F8]"}`} />
        </div>
        <p className="text-[9.5px] text-[#E8EAED] leading-[1.32]"><FormattedLines lines={m.reviewDraftLines} /></p>
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="text-[7.2px] text-[#9AA0A6] truncate">{approved ? (isRtl ? "منشور على جوجل" : "Live on Google") : (isRtl ? "بانتظار الاعتماد" : "Needs approval")}</span>
        <button type="button" onClick={onToggleApprove} aria-pressed={approved} className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[9.5px] font-medium border transition-colors cursor-pointer shrink-0 ${approved ? "bg-[var(--accent-terracotta)] border-[var(--accent-ember)] text-[var(--text-white)]" : "bg-[#303134] border-white/[0.18] text-[#E8EAED] hover:border-[var(--accent-ember)] hover:bg-[var(--accent-terracotta)]"}`}>
          {approved && <Icon name="check" className="w-2.5 h-2.5" strokeWidth={2.4} />}<span>{approved ? m.reviewApproved : m.reviewApprove}</span>
        </button>
      </div>
    </div>
  </div>
);

const InstagramPostMockup = ({ m, approved, onToggleApprove, isRtl = false }) => (
  <div className="w-full sm:w-[168px] shrink-0 rounded-[14px] bg-[#000000] border border-white/[0.12] overflow-hidden shadow-[0_20px_48px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.06)] transition-transform duration-500 group-hover:-translate-y-1">
    {/* Authentic iOS Instagram post header with Story gradient ring & verified badge */}
    <div className="flex items-center justify-between gap-1.5 px-2 py-[5px]">
      <div className="flex items-center gap-1.5 min-w-0">
        <span className="w-[21px] h-[21px] rounded-full p-[1.5px] shrink-0" style={{ background: "linear-gradient(225deg,#8134AF 0%,#DD2A7B 48%,#F58529 100%)" }}>
          <span className="w-full h-full rounded-full bg-[#141416] border-[1.2px] border-black flex items-center justify-center font-display text-[12px] leading-none pt-[1px] text-white">b</span>
        </span>
        <div className="min-w-0 leading-[1.08]">
          <div className="flex items-center gap-0.5 min-w-0">
            <span className="text-[8.5px] font-semibold text-white truncate">your.bistro</span>
            <svg viewBox="0 0 24 24" className="w-[8.5px] h-[8.5px] shrink-0" aria-hidden="true">
              <path fill="#0095F6" d="M12 2l2.4 1.9 3.1-.1 1.1 2.9 2.7 1.5-.8 3L22 13.8l-2 2.3.1 3.1-2.9 1.1-1.5 2.7-3-.8L10.2 22l-2.3-2-3.1.1-1.1-2.9-2.7-1.5.8-3L2 10.2l2-2.3-.1-3.1 2.9-1.1L8.3 1l3 .8z" />
              <path fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" d="M8 12.4l2.7 2.7 5.5-5.7" />
            </svg>
          </div>
          <div className="text-[6.6px] text-[#A8A8A8] truncate">{isRtl ? "الساحة الرئيسية" : "Main Courtyard"}</div>
        </div>
      </div>
      <svg viewBox="0 0 16 16" className="w-3 h-3 text-white/80 shrink-0" fill="currentColor" aria-hidden="true">
        <circle cx="3" cy="8" r="1.2" /><circle cx="8" cy="8" r="1.2" /><circle cx="13" cy="8" r="1.2" />
      </svg>
    </div>

    {/* Full-bleed moody overhead gourmet truffle burger & fries illustration */}
    <div className="relative w-full h-[84px] bg-[#0a0807] overflow-hidden">
      <svg viewBox="0 0 280 140" className="w-full h-full block" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="igBgr_table" cx="38%" cy="32%" r="78%">
            <stop offset="0%" stopColor="#5c3b27" />
            <stop offset="46%" stopColor="#261912" />
            <stop offset="100%" stopColor="#090706" />
          </radialGradient>
          <radialGradient id="igBgr_plateRim" cx="32%" cy="24%" r="75%">
            <stop offset="0%" stopColor="#464950" />
            <stop offset="48%" stopColor="#222428" />
            <stop offset="100%" stopColor="#0c0d0f" />
          </radialGradient>
          <radialGradient id="igBgr_plateWell" cx="50%" cy="46%" r="58%">
            <stop offset="0%" stopColor="#222429" />
            <stop offset="82%" stopColor="#121316" />
            <stop offset="100%" stopColor="#0b0c0e" />
          </radialGradient>
          <radialGradient id="igBgr_bun" cx="36%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#e8a44d" />
            <stop offset="44%" stopColor="#bf6d24" />
            <stop offset="84%" stopColor="#75340d" />
            <stop offset="100%" stopColor="#401a05" />
          </radialGradient>
          <radialGradient id="igBgr_patty" cx="42%" cy="38%" r="64%">
            <stop offset="0%" stopColor="#5e2d1a" />
            <stop offset="56%" stopColor="#32150c" />
            <stop offset="100%" stopColor="#170905" />
          </radialGradient>
          <linearGradient id="igBgr_cheese" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5bd42" />
            <stop offset="52%" stopColor="#d98916" />
            <stop offset="100%" stopColor="#945006" />
          </linearGradient>
          <linearGradient id="igBgr_fry" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e4ab48" />
            <stop offset="65%" stopColor="#b07020" />
            <stop offset="100%" stopColor="#6e410d" />
          </linearGradient>
          <radialGradient id="igBgr_aioli" cx="38%" cy="35%" r="66%">
            <stop offset="0%" stopColor="#fbf5e8" />
            <stop offset="72%" stopColor="#dfd3bc" />
            <stop offset="100%" stopColor="#aba08b" />
          </radialGradient>
          <radialGradient id="igBgr_vignette" cx="50%" cy="50%" r="64%">
            <stop offset="54%" stopColor="#000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.62" />
          </radialGradient>
          <filter id="igBgr_blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5.5" /></filter>
          <filter id="igBgr_soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5" /></filter>
        </defs>

        {/* Aged walnut wood background */}
        <rect width="280" height="140" fill="url(#igBgr_table)" />
        {[18, 42, 66, 94, 118].map((y) => (
          <path key={y} d={`M0 ${y} Q90 ${y + 3} 180 ${y - 2} T280 ${y + 1}`} fill="none" stroke="#000" strokeOpacity="0.26" strokeWidth="1.4" />
        ))}
        {/* Folded dark linen napkin edge */}
        <path d="M214 140 L280 96 L280 140 Z" fill="#1b1c20" />
        <path d="M214 140 L280 96" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1" />

        {/* Truffle aioli ramekin top-right */}
        <ellipse cx="231" cy="40" rx="20" ry="15" fill="#000" fillOpacity="0.58" filter="url(#igBgr_blur)" />
        <ellipse cx="228" cy="36" rx="18" ry="13.5" fill="#d9d4cb" />
        <ellipse cx="228" cy="36" rx="14.5" ry="10.5" fill="url(#igBgr_aioli)" />
        <ellipse cx="225" cy="33" rx="6" ry="2.6" fill="#fff" fillOpacity="0.35" />
        <circle cx="231" cy="36" r="1.2" fill="#4f6d34" />
        <circle cx="225" cy="38" r="0.8" fill="#2d2620" fillOpacity="0.7" />

        {/* Matte stoneware ceramic plate */}
        <ellipse cx="136" cy="80" rx="89" ry="54" fill="#000" fillOpacity="0.72" filter="url(#igBgr_blur)" />
        <ellipse cx="132" cy="73" rx="86" ry="53" fill="url(#igBgr_plateRim)" />
        <ellipse cx="132" cy="73" rx="71" ry="42" fill="url(#igBgr_plateWell)" />
        <path d="M62 56 A86 53 0 0 1 174 25" fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1.2" />

        {/* Crispy golden hand-cut fries on side */}
        <g transform="translate(56 80)">
          <rect x="0" y="6" width="38" height="7" rx="2.5" fill="url(#igBgr_fry)" transform="rotate(-18 0 6)" />
          <rect x="8" y="14" width="42" height="7.5" rx="2.5" fill="url(#igBgr_fry)" transform="rotate(-7 8 14)" />
          <rect x="2" y="21" width="36" height="6.8" rx="2.5" fill="url(#igBgr_fry)" transform="rotate(9 2 21)" />
          <rect x="16" y="4" width="32" height="6.5" rx="2.2" fill="#d89735" transform="rotate(-32 16 4)" />
        </g>

        {/* Burger cast shadow */}
        <ellipse cx="138" cy="87" rx="49" ry="26" fill="#000" fillOpacity="0.78" filter="url(#igBgr_blur)" />

        {/* Bottom toasted brioche base */}
        <ellipse cx="136" cy="84" rx="42" ry="18" fill="#8b4816" />
        {/* Crisp dark arugula leaves peeking around patty */}
        <path d="M90 79c5-9 17-9 21 0-7 6-15 6-21 0z" fill="#2e5c26" />
        <path d="M160 80c6-9 18-8 23 2-8 6-17 5-23-2z" fill="#3a7230" />
        <path d="M110 89c4-6 13-6 17 0-5 5-13 5-17 0z" fill="#2a5223" />
        <path d="M148 89c4-6 14-6 18 1-6 5-14 4-18-1z" fill="#468036" />
        {/* Seared wagyu patty with char bumps */}
        <ellipse cx="136" cy="76" rx="44" ry="20" fill="url(#igBgr_patty)" />
        <ellipse cx="122" cy="82" rx="7" ry="2.2" fill="#170804" fillOpacity="0.6" />
        <ellipse cx="152" cy="80" rx="8" ry="2.4" fill="#170804" fillOpacity="0.55" />
        {/* Glossy melted cheddar waterfall drip */}
        <path d="M97 69 C112 79, 128 84, 134 90 C138 94, 142 84, 152 80 C162 76, 170 79, 175 72 L173 65 L98 65 Z" fill="url(#igBgr_cheese)" />
        <path d="M114 75 C124 80, 131 84, 134 88" fill="none" stroke="#ffe599" strokeOpacity="0.7" strokeWidth="1.2" strokeLinecap="round" />

        {/* Domed glossy brioche crown bun */}
        <ellipse cx="136" cy="60" rx="43" ry="26" fill="url(#igBgr_bun)" />
        {/* Softbox studio rim sheen */}
        <ellipse cx="121" cy="48" rx="22" ry="11" fill="#ffe7bd" fillOpacity="0.22" filter="url(#igBgr_soft)" />
        <path d="M104 52 C110 42, 126 38, 142 40" fill="none" stroke="#fff3d6" strokeOpacity="0.34" strokeWidth="1.4" strokeLinecap="round" />

        {/* Toasted sesame seeds */}
        {[
          [116, 48, 14], [126, 44, -22], [139, 43, 8], [150, 48, 32],
          [112, 57, -18], [124, 54, 24], [136, 51, -12], [148, 55, 18], [159, 57, -28],
          [120, 64, 10], [133, 62, 26], [146, 64, -14], [157, 65, 22], [128, 70, -8], [142, 71, 16],
        ].map(([x, y, r]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="2.1" ry="1" fill="#f7e3b7" fillOpacity="0.92" transform={`rotate(${r} ${x} ${y})`} />
        ))}

        {/* Micro salt flakes & delicate steam wisps */}
        <circle cx="96" cy="49" r="0.9" fill="#fff" fillOpacity="0.65" />
        <circle cx="182" cy="56" r="1" fill="#fff" fillOpacity="0.58" />
        <circle cx="174" cy="96" r="0.85" fill="#fff" fillOpacity="0.5" />
        <path d="M118 28c-3-8 4-13 2-20M144 26c3-7-3-12-1-19" fill="none" stroke="#fff" strokeOpacity="0.09" strokeWidth="3.5" strokeLinecap="round" filter="url(#igBgr_soft)" />

        {/* Cinematic moody vignette */}
        <rect width="280" height="140" fill="url(#igBgr_vignette)" />
      </svg>

      {/* Authentic Instagram carousel counter pill */}
      <span dir="ltr" className="absolute top-1.5 end-1.5 rounded-full bg-black/68 backdrop-blur-sm border border-white/[0.12] px-1.5 py-[1px] text-[6.5px] font-semibold text-white/95 tabular-nums">1/3</span>
    </div>

    {/* Authentic Instagram action bar + carousel dots */}
    <div className="px-2 pt-1.5 pb-[2px] flex items-center justify-between" aria-hidden="true">
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="w-[12.5px] h-[12.5px] text-[#FF3040]" fill="currentColor"><path d="M12 20.4s-7.4-4.7-9.5-9.5A5.3 5.3 0 0 1 12 6.8a5.3 5.3 0 0 1 9.5 4.1c-2.1 4.8-9.5 9.5-9.5 9.5z" /></svg>
        <svg viewBox="0 0 24 24" className="w-[12px] h-[12px] text-white/90" fill="none" stroke="currentColor" strokeWidth="1.9"><path d="M21 12a8 8 0 0 1-11.5 7.2L4 20.5l1.3-5.2A8 8 0 1 1 21 12z" /></svg>
        <svg viewBox="0 0 24 24" className="w-[12px] h-[12px] text-white/90" fill="none" stroke="currentColor" strokeWidth="1.9"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
      </div>
      <div className="flex items-center gap-[3px]">
        <span className="w-[4px] h-[4px] rounded-full bg-[#0095F6]" />
        <span className="w-[3.5px] h-[3.5px] rounded-full bg-white/30" />
        <span className="w-[3.5px] h-[3.5px] rounded-full bg-white/30" />
      </div>
      <svg viewBox="0 0 24 24" className="w-[11.5px] h-[11.5px] text-white/90" fill="none" stroke="currentColor" strokeWidth="1.9"><path d="M6 3h12v18l-6-4-6 4V3z" /></svg>
    </div>

    <div className="px-2 text-[7.5px] font-semibold text-white leading-tight">{isRtl ? "284 إعجاب" : "284 likes"}</div>
    <p className="px-2 text-[8.2px] text-[#E9EDEF]/85 leading-[1.28] mt-[2px]">
      <span className="font-semibold text-white me-1">your.bistro</span>
      <FormattedLines lines={m.igCaptionLines} />
    </p>
    <div className="px-2 pt-1 pb-1.5 flex items-center justify-between gap-1.5">
      <button type="button" onClick={onToggleApprove} aria-pressed={approved} className={`inline-flex items-center gap-1 rounded-full px-2 py-[2px] text-[8px] font-semibold border transition-colors cursor-pointer ${approved ? "bg-[var(--accent-terracotta)] border-[var(--accent-ember)] text-[var(--text-white)]" : "bg-white/[0.06] border-white/[0.18] text-white hover:border-[var(--accent-ember)]"}`}>
        {approved && <Icon name="check" className="w-2.5 h-2.5" strokeWidth={2.5} />}<span>{approved ? m.igApproved : m.igReady}</span>
      </button>
      <span className="text-[6.8px] text-[#8E8E8E] shrink-0">{isRtl ? "منذ ساعتين" : "2h ago"}</span>
    </div>
  </div>
);

const MonthlyAnalyticsMockup = ({ m, isRtl }) => (
  <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center justify-end w-full sm:w-auto shrink-0 pt-2 sm:pt-0">
    <div className={`relative z-20 flex flex-row sm:flex-col flex-wrap gap-1.5 mb-2.5 sm:mb-0 ${isRtl ? "sm:-ms-6 items-start" : "sm:-me-6 items-start sm:items-end"}`}>
      {[m.analyticsPill1, m.analyticsPill2, m.analyticsPill3].map((pill) => (
        <span key={pill} className="rgp-glass-pill inline-flex items-center rounded-full border border-[var(--border-orbit)] px-3 py-1 text-[10.5px] font-medium text-[var(--text-primary)] shadow-[0_10px_24px_rgba(0,0,0,0.72)] whitespace-nowrap transition-transform duration-300 group-hover:-translate-y-0.5">{pill}</span>
      ))}
    </div>

    {/* Executive dark-mode cumulative revenue report with exact prior-period math ($12,480 vs $10,540 = +18.4%) */}
    <div className="relative z-10 w-full sm:w-[295px] md:w-[320px] rounded-xl bg-[#0E0F13] border border-white/[0.11] p-3 shadow-[0_22px_52px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.08)] overflow-hidden transition-transform duration-500 group-hover:-translate-y-1">
      {/* Header row */}
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <div className="min-w-0">
          <div className="text-[11px] font-semibold text-white leading-tight">{m.analyticsTitle}</div>
          <div className="text-[7.5px] text-[#7D838F] leading-tight mt-[1px]">{isRtl ? "صافي المبيعات · أكتوبر 2026" : "Net sales · Oct 2026"}</div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <span dir="ltr" className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/12 border border-emerald-500/30 px-1.5 py-[2px] text-[8px] font-semibold text-emerald-400 tabular-nums">▲ +18.4%</span>
          <span dir="ltr" className="rounded bg-white/[0.05] border border-white/[0.09] px-1.5 py-[2px] text-[7.2px] font-medium text-[#9AA0AC]">30D</span>
        </div>
      </div>

      {/* Dedicated KPI headline & legend row (zero overlap with chart curve) */}
      <div className="flex items-end justify-between gap-2 mb-1.5">
        <div className="flex items-baseline gap-1 min-w-0" dir="ltr">
          <span className="text-[18px] font-semibold tracking-tight text-white leading-none tabular-nums">{m.analyticsAmount}</span>
          <span className="text-[9.5px] text-[#8D929C]">{m.analyticsUnit}</span>
          <span className="text-[7.5px] text-[#696F7B] ms-1 tabular-nums">vs $10,540</span>
        </div>
        <div className="flex items-center gap-2 text-[7px] text-[#8D929C] shrink-0 pb-[2px]">
          <span className="inline-flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-[#ee5532]" />{isRtl ? "الحالي" : "Current"}</span>
          <span className="inline-flex items-center gap-1"><span className="w-2.5 border-t border-dashed border-[#828894]" />{isRtl ? "السابق" : "Prior"}</span>
        </div>
      </div>

      {/* Multi-series cumulative chart + daily order volume histogram + floating callout */}
      <svg viewBox="0 0 288 106" className="w-full h-[94px] sm:h-[98px] block" dir="ltr" aria-hidden="true">
        <defs>
          <linearGradient id="maChart_area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ee5532" stopOpacity="0.28" />
            <stop offset="68%" stopColor="#7d3422" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0E0F13" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="maChart_stroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#c9472c" />
            <stop offset="55%" stopColor="#ee5532" />
            <stop offset="100%" stopColor="#ff8863" />
          </linearGradient>
          <filter id="maChart_glow" x="-8%" y="-25%" width="116%" height="150%">
            <feDropShadow dx="0" dy="0" stdDeviation="2.1" floodColor="#ee5532" floodOpacity="0.58" />
          </filter>
        </defs>

        {/* Horizontal gridlines + Y-axis labels */}
        {[[12, "$15k"], [36, "$10k"], [60, "$5k"]].map(([y, lbl]) => (
          <g key={lbl}>
            <line x1="28" y1={y} x2="278" y2={y} stroke="rgba(255,255,255,0.065)" strokeWidth="0.9" strokeDasharray="2 3" />
            <text x="23" y={y + 2.5} textAnchor="end" fill="#6F7580" fontSize="6.8" fontFamily="Inter, sans-serif">{lbl}</text>
          </g>
        ))}
        <line x1="28" y1="84" x2="278" y2="84" stroke="rgba(255,255,255,0.11)" strokeWidth="0.9" />
        <text x="23" y="86.5" textAnchor="end" fill="#6F7580" fontSize="6.8" fontFamily="Inter, sans-serif">$0</text>

        {/* Subtle daily order volume bars (weekend rush spikes) */}
        {MA_DAILY_BARS.map((h, i) => (
          <rect key={i} x={32 + i * 12.6} y={84 - h} width="5.2" height={h} rx="1.2" fill={i === 14 ? "rgba(238,85,50,0.28)" : "rgba(255,255,255,0.055)"} />
        ))}

        {/* Prior-period dashed baseline ($10,540 total) */}
        <path d="M28 82.5 C50 81, 70 78, 90.5 73.2 C114 67.5, 134 65, 153 60.5 C176 55, 195 51, 215.5 45.7 C237 40.5, 256 36.8, 278 33.4" fill="none" stroke="#858B97" strokeOpacity="0.48" strokeWidth="1.2" strokeDasharray="3 2.5" strokeLinecap="round" />

        {/* Current-period cumulative sales area & glowing spline ($12,480 total) */}
        <path d="M28 84 L28 82 C48 80, 70 76, 90.5 70.6 C114 64, 132 61, 153 55.7 C176 49.5, 195 45, 215.5 38.8 C237 32.5, 256 28.5, 278 24.1 L278 84 Z" fill="url(#maChart_area)" />
        <path d="M28 82 C48 80, 70 76, 90.5 70.6 C114 64, 132 61, 153 55.7 C176 49.5, 195 45, 215.5 38.8 C237 32.5, 256 28.5, 278 24.1" fill="none" stroke="url(#maChart_stroke)" strokeWidth="2" strokeLinecap="round" filter="url(#maChart_glow)" />

        {/* Active vertical crosshair & synchronized data nodes at Oct 22 */}
        <line x1="215.5" y1="12" x2="215.5" y2="84" stroke="rgba(255,255,255,0.22)" strokeWidth="0.9" strokeDasharray="2 2" />
        <circle cx="215.5" cy="45.7" r="2.2" fill="#858B97" stroke="#0E0F13" strokeWidth="1" />
        <circle cx="215.5" cy="38.8" r="6.2" fill="#ee5532" fillOpacity="0.22" />
        <circle cx="215.5" cy="38.8" r="2.8" fill="#ee5532" stroke="#ffffff" strokeWidth="1.2" />
        <circle cx="278" cy="24.1" r="2.5" fill="#ffe7df" stroke="#ee5532" strokeWidth="1.3" />

        {/* Crisp floating inspection tooltip positioned cleanly clear of curve */}
        <g>
          <rect x="122" y="6" width="84" height="27" rx="5" fill="#171920" stroke="rgba(255,255,255,0.16)" strokeWidth="0.85" />
          <text x="128.5" y="16.5" fill="#9CA3AF" fontSize="6.4" fontWeight="500" fontFamily="Inter, sans-serif">Oct 22</text>
          <text x="199.5" y="16.5" textAnchor="end" fill="#34D399" fontSize="6.4" fontWeight="600" fontFamily="Inter, sans-serif">+18.0%</text>
          <text x="128.5" y="27.5" fill="#FFFFFF" fontSize="7.8" fontWeight="600" fontFamily="Inter, sans-serif">$9,420</text>
          <text x="199.5" y="27.5" textAnchor="end" fill="#6B7280" fontSize="6.2" fontFamily="Inter, sans-serif">vs $7,980</text>
        </g>

        {/* X-axis date ticks */}
        {[[28, "Oct 1", "start", false], [90.5, "Oct 8", "middle", false], [153, "Oct 15", "middle", false], [215.5, "Oct 22", "middle", true], [278, "Oct 29", "end", false]].map(([x, lbl, anchor, active]) => (
          <text key={lbl} x={x} y="98" textAnchor={anchor} fill={active ? "#E5E7EB" : "#6F7580"} fontSize="6.6" fontWeight={active ? "600" : "400"} fontFamily="Inter, sans-serif">{lbl}</text>
        ))}
      </svg>
    </div>
  </div>
);

const BentoPackCard = ({ card, className = "", flushBottom = false, children }) => (
  <article className={`group relative rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-dashed)] shadow-[0_18px_50px_rgba(0,0,0,0.65)] transition-colors overflow-hidden flex flex-col ${flushBottom ? "px-6 pt-4 sm:px-7 sm:pt-4 pb-0" : "px-6 py-4 sm:px-7 sm:py-4"} ${className}`}>
    <div aria-hidden="true" className="pointer-events-none absolute -top-24 -end-20 w-72 h-72 rounded-full opacity-[0.22] group-hover:opacity-[0.34] transition-opacity duration-500" style={{ background: "radial-gradient(circle, rgba(94,73,57,0.52) 0%, rgba(238,85,50,0.12) 45%, transparent 72%)" }} />
    <div className="relative z-10 flex items-center mb-1">
      <span className="font-display text-[30px] leading-none text-[var(--text-white)] tracking-wide">{card.num}</span>
    </div>
    <div className={`relative z-10 flex-1 flex flex-col sm:flex-row ${flushBottom ? "sm:items-end" : "sm:items-center"} xl:-mt-8 justify-between gap-5 xl:gap-6`}>
      <div className={`min-w-0 flex-1 xl:pt-8 ${flushBottom ? "pb-4 sm:pb-5 sm:self-center" : ""}`}>
        <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)] mb-1.5">{card.frontTag}</div>
        <h3 className="text-lg sm:text-[22px] font-semibold text-[var(--text-white)] leading-tight tracking-[-0.015em] mb-2">{card.title}</h3>
        <p className="text-[13px] sm:text-sm text-[var(--text-secondary)] leading-relaxed"><FormattedLines lines={card.descLines} /></p>
      </div>
      {children}
    </div>
  </article>
);

/* ---------- Project Brief Modal ---------- */
const ProjectModal = ({ open, onClose, t, initialVenue, initialBranches, showToast }) => {
  const [venueType, setVenueType] = useState(initialVenue);
  const [branchCount, setBranchCount] = useState(initialBranches);
  const [venueName, setVenueName] = useState("");
  const [city, setCity] = useState("");
  const [replyContact, setReplyContact] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => { if (open) { setVenueType(initialVenue); setBranchCount(initialBranches); } }, [open, initialVenue, initialBranches]);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onEsc = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onEsc);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onEsc); };
  }, [open, onClose]);

  const briefText = useMemo(() => {
    const v = t.quote.venueTypes.find((x) => x.id === venueType)?.label || venueType;
    const b = t.quote.branchCounts.find((x) => x.id === branchCount)?.label || branchCount;
    return ["Brability — Restaurant Growth Pack Brief", `Venue type: ${v}`, `Branches: ${b}`, venueName.trim() && `Venue name: ${venueName.trim()}`, city.trim() && `City: ${city.trim()}`, replyContact.trim() && `Contact: ${replyContact.trim()}`, notes.trim() && `Notes: ${notes.trim()}`].filter(Boolean).join("\n");
  }, [t, venueType, branchCount, venueName, city, replyContact, notes]);

  if (!open) return null;
  const inputCls = "w-full rounded-lg bg-[var(--bg-void)] border border-[var(--border-subtle)] focus:border-[var(--accent-ember)] focus:outline-none px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors";
  const lblCls = "block text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-1.5";
  const waHref = `${CONTACT.whatsappBase}?text=${encodeURIComponent(briefText)}`;
  const mailHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Restaurant Growth Pack Quote Request")}&body=${encodeURIComponent(briefText)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="relative w-full max-w-lg rounded-2xl bg-[var(--bg-base)] border border-[var(--border-orbit)] shadow-[0_32px_100px_rgba(0,0,0,0.92)] overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-xl border border-dashed border-[var(--border-dashed)]" />
        <div className="relative z-10 p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent-ember)] mb-1">{t.modal.kicker}</div>
              <h2 id="project-modal-title" className="font-display text-4xl leading-[0.95] text-[var(--text-white)] tracking-wide">{t.modal.heading}</h2>
            </div>
            <button type="button" onClick={onClose} aria-label={t.modal.closeLabel} className="w-9 h-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-void)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-white)] hover:border-[var(--border-orbit)] transition-colors cursor-pointer shrink-0"><Icon name="close" /></button>
          </div>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">{t.modal.subtext}</p>
          <div className="space-y-4">
            <OptionGroup options={t.quote.venueTypes} value={venueType} onChange={setVenueType} tone="ember" />
            <OptionGroup options={t.quote.branchCounts} value={branchCount} onChange={setBranchCount} tone="elevated" />
            <div className="grid sm:grid-cols-2 gap-3">
              <div><label className={lblCls}>{t.modal.nameLabel}</label><input type="text" value={venueName} onChange={(e) => setVenueName(e.target.value)} placeholder={t.modal.namePlaceholder} className={inputCls} /></div>
              <div><label className={lblCls}>{t.modal.cityLabel}</label><input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder={t.modal.cityPlaceholder} className={inputCls} /></div>
            </div>
            <div><label className={lblCls}>{t.modal.contactLabel}</label><input type="text" value={replyContact} onChange={(e) => setReplyContact(e.target.value)} placeholder={t.modal.contactPlaceholder} className={inputCls} /></div>
            <div><label className={lblCls}>{t.modal.notesLabel}</label><textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t.modal.notesPlaceholder} className={`${inputCls} resize-none`} /></div>
          </div>
          <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="rgp-aurora-btn flex-1 inline-flex items-center justify-center gap-2 rounded-full text-[var(--text-white)] text-sm font-medium px-5 py-3 transition-transform hover:-translate-y-0.5"><Icon name="whatsapp" className="w-4 h-4 text-[var(--accent-ember)]" />{t.modal.whatsappCta}</a>
            <a href={mailHref} className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)] hover:border-[var(--border-orbit)] text-[var(--text-primary)] text-sm font-medium px-4 py-3 transition-colors"><Icon name="mail" />{t.modal.emailCta}</a>
            <button type="button" onClick={async () => { if (await copyTextSafely(briefText)) showToast(t.modal.copiedToast); }} className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)] hover:border-[var(--border-orbit)] text-[var(--text-secondary)] hover:text-[var(--text-white)] text-sm font-medium px-4 py-3 transition-colors cursor-pointer"><Icon name="copy" /><span className="sm:sr-only">{t.modal.copyCta}</span></button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------- Main Application ---------- */
export default function App() {
  const [lang, setLang] = useState("en");
  const [reviewMockApproved, setReviewMockApproved] = useState(false);
  const [igMockApproved, setIgMockApproved] = useState(false);
  const [demoStep, setDemoStep] = useState(0);
  const [selectedDish, setSelectedDish] = useState(null);
  const [draftApproved, setDraftApproved] = useState(false);
  const [customMessages, setCustomMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [botTyping, setBotTyping] = useState(false);
  const [checkedInputs, setCheckedInputs] = useState({});
  const [activeSetupStep, setActiveSetupStep] = useState(0);
  const [quoteVenue, setQuoteVenue] = useState("restaurant");
  const [quoteBranches, setQuoteBranches] = useState("1");
  const [quoteName, setQuoteName] = useState("");
  const [quoteCity, setQuoteCity] = useState("");
  const [quoteFocus, setQuoteFocus] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [showFloating, setShowFloating] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const heroRef = useRef(null), toastTimerRef = useRef(null), touchStartXRef = useRef(null), chatBodyRef = useRef(null), chatInputRef = useRef(null), demoMountedRef = useRef(false), chatMountedRef = useRef(false), typingTimerRef = useRef(null), smoothScrollToRef = useRef(null);
  const t = CONTENT[lang], isRtl = lang === "ar";
  const flipX = isRtl ? "-scale-x-100" : "";
  const wrapCls = "w-full max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-10 xl:px-14";
  const readyCount = Object.values(checkedInputs).filter(Boolean).length;

  const showToast = (msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(""), 2600);
  };

  useEffect(() => () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
  }, []);

  // Scroll only inside the iPhone WhatsApp thread so the main page never jumps.
  useEffect(() => {
    if (!demoMountedRef.current) { demoMountedRef.current = true; return; }
    const el = chatBodyRef.current;
    if (!el) return;
    el.scrollTo({ top: demoStep === 0 || demoStep === 3 ? 0 : el.scrollHeight, behavior: "smooth" });
  }, [demoStep]);

  useEffect(() => {
    if (!chatMountedRef.current) { chatMountedRef.current = true; return; }
    if (customMessages.length === 0 && !botTyping) return;
    const el = chatBodyRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [customMessages, botTyping]);

  const getBotReply = (text) => {
    const q = text.toLowerCase();
    if (q.includes("8") || q.includes("٨")) {
      return isRtl
        ? "تم الحجز: 4 أشخاص الساعة 8:00 مساءً. هل ترغب في الاطلاع على القائمة النباتية؟"
        : "Booked: 4 people at 8:00 pm. Would you like to see our vegetarian menu?";
    }
    if (q.includes("9:30") || q.includes("٩:٣٠") || q.includes("9")) {
      return isRtl
        ? "تم الحجز: 4 أشخاص الساعة 9:30 مساءً. بانتظاركم الليلة!"
        : "Booked: 4 people at 9:30 pm. We look forward to hosting you tonight!";
    }
    if (q.includes("veg") || q.includes("menu") || q.includes("نبات") || q.includes("قائمة") || q.includes("منيو")) {
      return isRtl
        ? "قائمتنا النباتية: بانير تكا، راب فلافل، برياني فطر، وليموناضة بالنعناع."
        : "Our vegetarian menu: Paneer tikka, Falafel wrap, Mushroom biryani, and Mint lemonade.";
    }
    if (q.includes("hour") || q.includes("open") || q.includes("time") || q.includes("ساعات") || q.includes("وقت") || q.includes("فتح")) {
      return isRtl
        ? "نفتح يومياً من 11:00 صباحاً حتى 11:00 مساءً (والجمعة حتى 12:00 منتصف الليل)."
        : "We're open daily from 11:00 am to 11:00 pm (and until 12:00 am on Fridays).";
    }
    if (q.includes("locat") || q.includes("where") || q.includes("address") || q.includes("موقع") || q.includes("عنوان") || q.includes("وين")) {
      return isRtl
        ? "موقعنا: شارع المطاعم الرئيسي، بجانب الساحة الوسطى. تتوفر مواقف مجانية للضيوف."
        : "Find us on Main Dining Avenue, next to Central Courtyard. Free guest parking available.";
    }
    return isRtl
      ? "تم استلام رسالتك! سيتابع معك فريق المطعم فوراً لأي طلب خاص."
      : "Got it! I've noted your request and passed it to the restaurant team to confirm.";
  };

  const sendInteractiveMessage = (rawText) => {
    const clean = rawText.trim();
    if (!clean) return;
    const nowTime = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).toLowerCase();
    setCustomMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: "guest", text: clean, time: nowTime }]);
    setChatInput("");
    setBotTyping(true);
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    typingTimerRef.current = setTimeout(() => {
      setBotTyping(false);
      setCustomMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}`, role: "bot", text: getBotReply(clean), time: nowTime },
      ]);
    }, 650);
  };

  useEffect(() => {
    const onScroll = () => {
      setShowFloating(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Slow, weighted inertia smooth scroll (zero deps; respects reduced motion, modals & inner scrollables)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;

    const DAMPING = 3.9;      // lower = slower, silkier inertia settle
    const WHEEL_SCALE = 0.82; // measured, unhurried distance per wheel tick
    const MAX_STEP = 220;     // caps aggressive spins from jumping past sections
    const EPSILON = 0.35;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let lastWrittenY = window.scrollY;
    let rafId = 0;
    let lastTime = 0;
    let glide = null; // { startY, endY, startTime, duration }

    const getMaxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const clampY = (y) => Math.max(0, Math.min(getMaxScroll(), y));
    const applyScroll = (y) => {
      try { window.scrollTo({ top: y, behavior: "instant" }); }
      catch { window.scrollTo(0, y); }
      lastWrittenY = window.scrollY;
    };
    const stopLoop = () => {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      glide = null;
      lastTime = 0;
    };

    const canScrollAncestor = (target, deltaY) => {
      let node = target instanceof Element ? target : target?.parentElement;
      while (node && node !== document.body && node !== document.documentElement) {
        const style = window.getComputedStyle(node);
        const oy = style.overflowY;
        if ((oy === "auto" || oy === "scroll" || oy === "overlay") && node.scrollHeight > node.clientHeight + 1) {
          const contained = style.overscrollBehaviorY === "contain" || style.overscrollBehaviorY === "none";
          const atTop = node.scrollTop <= 0;
          const atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
          if (contained || (deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return true;
        }
        node = node.parentElement;
      }
      return false;
    };

    const tick = (now) => {
      if (document.body.style.overflow === "hidden") { stopLoop(); return; }
      if (Math.abs(window.scrollY - lastWrittenY) > 2) {
        currentY = targetY = window.scrollY;
        stopLoop();
        return;
      }

      if (glide) {
        const p = Math.min(1, (now - glide.startTime) / glide.duration);
        const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        currentY = targetY = glide.startY + (glide.endY - glide.startY) * eased;
        applyScroll(currentY);
        if (p >= 1) {
          currentY = targetY = glide.endY;
          applyScroll(currentY);
          stopLoop();
          return;
        }
        rafId = requestAnimationFrame(tick);
        return;
      }

      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;
      targetY = clampY(targetY);
      currentY += (targetY - currentY) * (1 - Math.exp(-DAMPING * dt));

      if (Math.abs(targetY - currentY) < EPSILON) {
        currentY = targetY;
        applyScroll(currentY);
        stopLoop();
        return;
      }

      applyScroll(currentY);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId) {
        lastTime = 0;
        lastWrittenY = window.scrollY;
        rafId = requestAnimationFrame(tick);
      }
    };

    smoothScrollToRef.current = (destY, duration = 1350) => {
      if (document.body.style.overflow === "hidden") return;
      const startY = window.scrollY;
      const endY = clampY(destY);
      if (Math.abs(endY - startY) < 1) return;
      currentY = startY;
      targetY = endY;
      glide = { startY, endY, startTime: performance.now(), duration };
      startLoop();
    };

    const onWheel = (e) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey) return;
      if (document.body.style.overflow === "hidden") return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 16;
      else if (e.deltaMode === 2) delta *= window.innerHeight;
      if (delta === 0) return;

      if (canScrollAncestor(e.target, delta)) return;
      if (getMaxScroll() <= 0) return;

      if (!rafId) {
        currentY = targetY = window.scrollY;
      } else if (glide) {
        targetY = currentY = window.scrollY;
        glide = null;
      }

      const scaled = Math.max(-MAX_STEP, Math.min(MAX_STEP, delta * WHEEL_SCALE));
      const nextTarget = clampY(targetY + scaled);
      if (nextTarget === targetY && Math.abs(window.scrollY - targetY) < 1) return;

      e.preventDefault();
      targetY = nextTarget;
      startLoop();
    };

    const onScroll = () => {
      if (!rafId) currentY = targetY = lastWrittenY = window.scrollY;
    };
    const onResize = () => {
      const max = getMaxScroll();
      targetY = Math.min(targetY, max);
      currentY = Math.min(currentY, max);
    };
    const onCancelInput = () => {
      if (rafId) { stopLoop(); currentY = targetY = lastWrittenY = window.scrollY; }
    };
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.target?.isContentEditable) return;
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) onCancelInput();
    };
    const onPointerDown = (e) => {
      const sbW = window.innerWidth - document.documentElement.clientWidth;
      if (sbW <= 0) return;
      const onScrollbar = document.documentElement.dir === "rtl"
        ? e.clientX <= sbW
        : e.clientX >= document.documentElement.clientWidth;
      if (onScrollbar) onCancelInput();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("touchstart", onCancelInput, { passive: true });
    window.addEventListener("keydown", onKeyDown, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    return () => {
      stopLoop();
      smoothScrollToRef.current = null;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("touchstart", onCancelInput);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const handleHeroMove = (e) => {
    if (!heroRef.current) return;
    const r = heroRef.current.getBoundingClientRect();
    heroRef.current.style.setProperty("--mx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    heroRef.current.style.setProperty("--my", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
  };

  const resetDemo = () => {
    setDemoStep(0);
    setSelectedDish(null);
    setDraftApproved(false);
    setCustomMessages([]);
    setChatInput("");
    setBotTyping(false);
  };
  const handleJumpToDemo = () => {
    const el = document.getElementById("busy-evening");
    if (el) {
      const rect = el.getBoundingClientRect();
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const offset = rect.height < window.innerHeight ? (window.innerHeight - rect.height) / 2 : 0;
      const dest = Math.max(0, Math.min(maxScroll, rect.top + window.scrollY - offset));
      if (smoothScrollToRef.current) smoothScrollToRef.current(dest, 1350);
      else el.scrollIntoView({ behavior: "auto", block: "center" });
    }
    resetDemo();
  };
  const stepDemo = (delta) => { setDemoStep((s) => Math.max(0, Math.min(3, s + delta))); };
  const handleDemoKey = (e) => { if (e.key === "ArrowRight") stepDemo(isRtl ? -1 : 1); else if (e.key === "ArrowLeft") stepDemo(isRtl ? 1 : -1); };
  const handleDemoTouchEnd = (e) => {
    if (touchStartXRef.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) > 42) stepDemo((dx < 0 ? 1 : -1) * (isRtl ? -1 : 1));
  };

  const toggleQuoteFocus = (id) => {
    setQuoteFocus((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const prefilledQuoteMessage = useMemo(() => {
    const v = t.quote.venueTypes.find((x) => x.id === quoteVenue)?.label || quoteVenue;
    const b = t.quote.branchCounts.find((x) => x.id === quoteBranches)?.label || quoteBranches;
    const f = t.quote.focusOptions.filter((x) => quoteFocus.includes(x.id)).map((x) => x.label);
    return t.quote.buildMessage(v, b, quoteName, quoteCity, f);
  }, [t, quoteVenue, quoteBranches, quoteName, quoteCity, quoteFocus]);
  const prefilledQuoteWaHref = `${CONTACT.whatsappBase}?text=${encodeURIComponent(prefilledQuoteMessage)}`;

  return (
    <div dir={t.dir} className={`min-h-screen bg-[var(--bg-void)] text-[var(--text-primary)] ${isRtl ? "font-arabic" : "font-sans"} selection:bg-[var(--accent-terracotta)] selection:text-white`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600&family=Inter:wght@400;500;600;700&family=Teko:wght@400;500;600;700&display=swap');
        :root {
          --bg-void: #0b0c0e; --bg-base: #121316; --bg-surface: #1c1d21; --bg-elevated: #23252a; --bg-subtle: #151619; --bg-bubble-in: #26272b;
          --border-subtle: #2a2c32; --border-dashed: #3a3c42; --border-orbit: rgba(255, 255, 255, 0.16);
          --text-primary: #f0f1f3; --text-white: #ffffff; --text-secondary: #a1a5ad; --text-muted: #70747c;
          --accent-ember: #ee5532; --accent-terracotta: #7d3422; --accent-bronze-top: #5e4939; --accent-bronze-bottom: #12100f;
          --aurora-border: linear-gradient(120deg, #5c9be6, #8c6ce8, #e87a56);
        }
        .font-display { font-family: 'Teko', sans-serif; }
        .font-arabic { font-family: 'IBM Plex Sans Arabic', 'Inter', sans-serif; }
        .rgp-hero-full { min-height: calc(100vh - 69px); min-height: calc(100svh - 69px); }
        .rgp-hero-grid { background-image: linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px); background-size: 46px 46px; }
        .rgp-headline-glow { text-shadow: 0 0 38px rgba(238,85,50,0.34), 0 0 12px rgba(238,85,50,0.22); }
        .rgp-stat-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          background: linear-gradient(148deg, rgba(255,255,255,0.075) 0%, rgba(255,255,255,0.024) 36%, rgba(14,15,20,0.46) 72%, rgba(26,17,15,0.52) 100%);
          border: 1px solid rgba(255,255,255,0.11);
          border-top-color: rgba(255,255,255,0.24);
          border-inline-start-color: rgba(255,255,255,0.16);
          border-bottom-color: rgba(255,255,255,0.06);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), inset 1px 0 0 rgba(255,255,255,0.07), inset 0 18px 34px rgba(255,255,255,0.03), inset 0 -18px 36px rgba(238,85,50,0.045), 0 20px 48px -12px rgba(0,0,0,0.78), 0 4px 16px rgba(0,0,0,0.45);
          backdrop-filter: blur(22px) saturate(165%) brightness(1.06);
          -webkit-backdrop-filter: blur(22px) saturate(165%) brightness(1.06);
          transition: border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s cubic-bezier(0.22,1,0.36,1);
        }
        .rgp-stat-card > * { position: relative; z-index: 1; }
        .rgp-stat-card::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          background-image:
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.055'/%3E%3C/svg%3E"),
            radial-gradient(120% 80% at 8% -10%, rgba(255,255,255,0.14) 0%, transparent 48%),
            radial-gradient(90% 70% at 105% 110%, rgba(238,85,50,0.11) 0%, transparent 55%),
            linear-gradient(122deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.015) 28%, transparent 52%);
        }
        .rgp-stat-card::after {
          content: "";
          position: absolute;
          top: 0;
          left: 10%;
          right: 10%;
          height: 1px;
          pointer-events: none;
          z-index: 2;
          background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.48) 32%, rgba(255,255,255,0.18) 68%, transparent 100%);
        }
        .rgp-stat-card:hover {
          transform: translateY(-2px);
          border-color: rgba(255,255,255,0.18);
          border-top-color: rgba(255,255,255,0.32);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.3), inset 1px 0 0 rgba(255,255,255,0.11), inset 0 20px 38px rgba(255,255,255,0.05), inset 0 -18px 36px rgba(238,85,50,0.075), 0 26px 56px -14px rgba(0,0,0,0.86), 0 0 28px rgba(238,85,50,0.09);
        }
        .rgp-glass-pill { background: rgba(20,21,25,0.86); }
        .rgp-aurora-btn { position: relative; background: linear-gradient(var(--bg-surface), var(--bg-surface)) padding-box, var(--aurora-border) border-box; border: 1px solid transparent; box-shadow: 0 10px 30px rgba(0,0,0,0.55); }
        .rgp-grain { background-image: radial-gradient(rgba(255,255,255,0.03) 1px, transparent 0); background-size: 16px 16px; }
        .rgp-stitched::after { content: ""; position: absolute; inset: 10px; border-radius: 16px; border: 1px dashed var(--border-dashed); pointer-events: none; }
        .rgp-preserve-3d { transform-style: preserve-3d; }
        .rgp-phone-stage { perspective: 1650px; perspective-origin: 22% 48%; }
        .rgp-phone-stage-rtl { perspective: 1650px; perspective-origin: 78% 48%; }
        .rgp-phone-rig { transform-style: preserve-3d; transition: transform 0.6s cubic-bezier(0.22,1,0.36,1); }
        .rgp-phone-rig.is-tracking { transition: transform 0.14s ease-out; }
        .rgp-tilt-phone { transform: translateY(var(--ty, 0px)) rotateZ(var(--rz, -6.8deg)) rotateY(var(--ry, 21deg)) rotateX(var(--rx, 2deg)); }
        .rgp-tilt-phone-rtl { transform: translateY(var(--ty, 0px)) rotateZ(var(--rz, 6.8deg)) rotateY(var(--ry, -21deg)) rotateX(var(--rx, 2deg)); }
        .rgp-glass-glare { background: radial-gradient(circle at var(--gx, 28%) var(--gy, 22%), rgba(255,255,255,0.12) 0%, transparent 45%), linear-gradient(var(--ga, 122deg), rgba(255,255,255,0.06) 0%, transparent 32%); }
        .rgp-active-node { background: linear-gradient(155deg, rgba(125,52,34,0.38) 0%, rgba(28,29,33,0.92) 100%); }
        .rgp-stroke-num { color: transparent; -webkit-text-stroke: 1px rgba(255,255,255,0.28); transition: color 0.35s, -webkit-text-stroke 0.35s; }
        .rgp-stroke-num.is-active { color: var(--accent-ember); -webkit-text-stroke: 1px var(--accent-ember); }
        .rgp-reveal { animation: rgpReveal 0.35s ease-out both; }
        @keyframes rgpReveal { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <main id="restaurant-growth-pack" className="scroll-mt-24">
        {/* SECTION 01: FULL-VIEWPORT HERO */}
        <section ref={heroRef} onMouseMove={handleHeroMove} className="rgp-hero-full rgp-hero-grid relative overflow-hidden flex items-center pt-10 pb-20 lg:pt-12 lg:pb-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(640px circle at var(--mx, 58%) var(--my, 48%), rgba(238,85,50,0.11), transparent 65%)" }} />
          <div className={`${wrapCls} relative z-10`}>
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-10 lg:gap-8 xl:gap-10 2xl:gap-12">
              <div className="flex flex-col justify-center xl:w-fit">
                <h1 className={`font-display uppercase tracking-wide leading-[0.88] ${isRtl ? "text-5xl sm:text-6xl xl:text-7xl leading-tight" : "text-[clamp(3.2rem,5.4vw,6.4rem)]"}`}>
                  <span className="block text-white whitespace-nowrap">{t.hero.headlineLine1}</span>
                  <span className="block text-[#fff1ec] rgp-headline-glow whitespace-nowrap">{t.hero.headlineLine2}</span>
                </h1>
                <p className="mt-5 text-sm sm:text-[15px] xl:text-base text-[var(--text-secondary)] leading-relaxed xl:w-0 xl:min-w-full">{t.hero.lead}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button type="button" onClick={() => setModalOpen(true)} className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-ember)] hover:bg-[#ff6642] text-white text-sm font-semibold px-6 py-3 shadow-[0_12px_30px_rgba(238,85,50,0.3)] transition-all hover:-translate-y-0.5 cursor-pointer">
                    <span>{t.hero.startBtn}</span><Icon name="arrowUpRight" className={`w-4 h-4 ${flipX}`} />
                  </button>
                  <a href={prefilledQuoteWaHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-base)] border border-white/[0.15] hover:border-emerald-400/60 text-white text-sm font-medium px-5 py-3 transition-colors">
                    <Icon name="whatsapp" className="w-4 h-4 text-emerald-400" /><span>{t.hero.walkthroughBtn}</span>
                  </a>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-muted)]">
                  <Icon name="starFilled" className="w-3.5 h-3.5 text-[var(--accent-ember)]" />
                  <span>{t.hero.trustPrimary}</span><span>•</span><span>{t.hero.trustSecondary}</span>
                </div>
              </div>

              <HeroTiltedPhone phone={t.hero.phone} isRtl={isRtl} />
              <HeroSpecsStack hero={t.hero} />
            </div>
          </div>

          <div className="z-20 absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2">
            <button type="button" onClick={handleJumpToDemo} className="rgp-glass-pill inline-flex items-center gap-2 rounded-full border border-white/[0.16] hover:border-[var(--accent-ember)] px-5 py-2.5 text-xs sm:text-[13px] font-medium text-white shadow-[0_12px_32px_rgba(0,0,0,0.75)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.85),0_0_22px_rgba(238,85,50,0.28)] backdrop-blur-md transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap">
              <span>{t.hero.seeWorkingBtn}</span>
              <Icon name="chevronDown" className="w-3.5 h-3.5 text-[var(--accent-ember)]" strokeWidth={2.2} />
            </button>
          </div>
        </section>

        {/* SECTION 02: SEE IT WORKING (INTERACTIVE FRONT-VIEW IPHONE) */}
        <section id="busy-evening" className={`${wrapCls} py-16 sm:py-24 border-t border-[var(--border-subtle)]`}>
          <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-base)] grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent-ember)] mb-2">{t.demo.kicker}</div>
                <h2 className={`font-display uppercase text-white ${isRtl ? "text-4xl sm:text-5xl leading-tight" : "text-5xl sm:text-6xl leading-[0.88]"}`}>{t.demo.heading}</h2>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-4 max-w-md leading-relaxed">{t.demo.subtext}</p>
                <div className="mt-7 space-y-2">
                  {t.demo.steps.map((s, idx) => (
                    <button key={s.id} type="button" onClick={() => setDemoStep(idx)} className={`w-full text-start rounded-xl border px-4 py-3 flex items-center gap-3 transition-colors cursor-pointer ${idx === demoStep ? "rgp-active-node border-[var(--accent-ember)] text-white" : "bg-[var(--bg-subtle)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-white"}`}>
                      <span className={`font-display text-2xl leading-none w-6 shrink-0 ${idx === demoStep ? "text-[var(--accent-ember)]" : "text-[var(--text-muted)]"}`}>{`0${idx + 1}`}</span>
                      <div className="min-w-0">
                        <div className="text-sm font-medium leading-tight">{s.label}</div>
                        <div className="text-xs text-[var(--text-muted)] mt-0.5 truncate">{s.caption}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" onClick={() => stepDemo(-1)} disabled={demoStep === 0} className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-orbit)] disabled:opacity-40 px-4 py-2 text-xs font-medium text-white cursor-pointer"><Icon name={isRtl ? "chevronRight" : "chevronLeft"} className="w-3.5 h-3.5" /><span>{t.demo.prev}</span></button>
                  <button type="button" onClick={() => stepDemo(1)} disabled={demoStep === 3} className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-orbit)] disabled:opacity-40 px-4 py-2 text-xs font-medium text-white cursor-pointer"><span>{t.demo.next}</span><Icon name={isRtl ? "chevronLeft" : "chevronRight"} className="w-3.5 h-3.5" /></button>
                </div>
                <p className="text-xs text-[var(--text-muted)]">{t.demo.hint}</p>
              </div>
            </div>

            <div tabIndex={0} onKeyDown={handleDemoKey} onTouchStart={(e) => { touchStartXRef.current = e.touches[0].clientX; }} onTouchEnd={handleDemoTouchEnd} className="lg:col-span-6 relative bg-[var(--bg-subtle)] lg:border-s border-t lg:border-t-0 border-[var(--border-subtle)] p-6 sm:p-10 flex flex-col items-center justify-center min-h-[560px] sm:min-h-[620px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-ember)] overflow-hidden">
              <div className="rgp-grain pointer-events-none absolute inset-0 opacity-40" />
              {/* Subtle ember glow behind the front-view iPhone */}
              <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[520px] rounded-full blur-3xl opacity-30" style={{ background: "radial-gradient(ellipse, rgba(238,85,50,0.45) 0%, rgba(125,52,34,0.2) 50%, transparent 75%)" }} />

              {/* Interactive prompt badge above the iPhone */}
              <div className="relative z-10 mb-4 inline-flex items-center gap-2 rounded-full bg-[#1a1210] border px-3.5 py-1.5 text-[11px] font-medium text-[#ffe9e3] shadow-[0_10px_28px_rgba(0,0,0,0.6)]" style={{ borderColor: "rgba(238,85,50,0.55)" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ember)] animate-pulse" />
                <span>{t.demo.tryIt}</span>
              </div>

              {/* Front-view iPhone with WhatsApp Business */}
              <div className="relative z-10 w-full max-w-[310px] sm:max-w-[330px] rounded-[46px] p-[3px] shadow-[0_36px_90px_rgba(0,0,0,0.88)]" style={{ background: "linear-gradient(155deg,#6b6f7a 0%,#2d3037 22%,#1d1f24 50%,#3c3f48 74%,#6d4334 95%,#2b2220 100%)" }}>
                {/* Side hardware button hints */}
                <span aria-hidden="true" className="hidden sm:block absolute -left-[3px] top-[118px] w-[3px] h-[28px] rounded-l-sm bg-[#3a3d45]" />
                <span aria-hidden="true" className="hidden sm:block absolute -left-[3px] top-[160px] w-[3px] h-[46px] rounded-l-sm bg-[#3a3d45]" />
                <span aria-hidden="true" className="hidden sm:block absolute -right-[3px] top-[148px] w-[3px] h-[64px] rounded-r-sm bg-[#3a3d45]" />

                <div className="w-full h-[580px] sm:h-[600px] rounded-[43px] bg-[#040405] p-[6px] flex flex-col overflow-hidden">
                  <div className="w-full h-full rounded-[37px] bg-[#0B141A] flex flex-col overflow-hidden">
                    {/* iOS Status Bar & Dynamic Island */}
                    <div className="relative flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-semibold text-white/95 bg-[#161E23]">
                      <span dir="ltr" className="tabular-nums">9:41</span>
                      <div aria-hidden="true" className="absolute top-[9px] left-1/2 -translate-x-1/2 w-[82px] h-[22px] rounded-full bg-black flex items-center justify-between px-2">
                        <span className="w-[14px] h-[6px] rounded-full bg-[#090a0d]" />
                        <span className="w-[8.5px] h-[8.5px] rounded-full border border-[#1d2333]" style={{ background: "radial-gradient(circle at 38% 35%,#2a4d8f 0%,#0d1a38 45%,#05070e 85%)" }} />
                      </div>
                      <WaIosStatusIcons />
                    </div>

                    {/* Authentic iOS WhatsApp Business Header */}
                    <div className="flex items-center justify-between gap-2 px-2.5 py-2 bg-[#161E23] border-b border-white/[0.06]">
                      <div className="flex items-center gap-1 min-w-0">
                        <div className="flex items-center text-[#E9EDEF] shrink-0">
                          <Icon name={isRtl ? "chevronRight" : "chevronLeft"} className="w-[19px] h-[19px]" strokeWidth={2.2} />
                          <span className="text-[12px] font-medium -ms-1 tabular-nums" dir="ltr">2</span>
                        </div>
                        <span className="w-[33px] h-[33px] rounded-full bg-[var(--accent-terracotta)] border border-white/[0.12] text-white flex items-center justify-center font-display text-[21px] leading-none pt-0.5 shrink-0 ms-1">b</span>
                        <div className="min-w-0 leading-tight ms-1.5">
                          <div className="flex items-center gap-1 min-w-0">
                            <span className="text-[13px] font-semibold text-[#E9EDEF] truncate">{t.demo.headerBrand}</span>
                            <WaVerifiedBadge className="w-[13px] h-[13px]" />
                          </div>
                          <div className={`text-[10px] truncate ${botTyping ? "text-[#00A884] font-medium" : "text-[#8696A0]"}`}>{botTyping ? t.demo.typingStatus : t.demo.onlineStatus}</div>
                        </div>
                      </div>
                      <WaHeaderActions />
                    </div>

                    {/* Scrollable Authentic WhatsApp Chat Body */}
                    <div ref={chatBodyRef} className="flex-1 overflow-y-auto overscroll-contain px-3 py-3 space-y-2" style={WA_WALLPAPER_STYLE}>
                      <div className="mx-auto w-fit rounded-md bg-[#182229] px-2.5 py-[2.5px] text-[9px] font-medium text-[#8696A0] shadow-[0_1px_0.5px_rgba(0,0,0,0.3)]">{t.demo.today}</div>
                      <div className="mx-auto max-w-[92%] rounded-md bg-[#182229]/95 px-2.5 py-1.5 text-[8.5px] leading-[1.35] text-[#FFD279]/90 text-center flex items-start justify-center gap-1.5 shadow-[0_1px_0.5px_rgba(0,0,0,0.28)]">
                        <WaLockIcon className="w-[9px] h-[9px] mt-[2px]" /><span>{t.demo.encrypted}</span>
                      </div>

                      {demoStep < 3 ? (
                        <>
                          <div className="rgp-reveal flex justify-start pt-0.5">
                            <div className={`relative max-w-[85%] rounded-[10px] ${isRtl ? "rounded-tr-none" : "rounded-tl-none"} bg-[#202C33] px-3 py-[7px] text-[12px] text-[#E9EDEF] shadow-[0_1px_0.5px_rgba(0,0,0,0.38)]`}>
                              <WaTail role="guest" isRtl={isRtl} color="#202C33" />
                              <div className="flow-root leading-[1.38]">
                                <span className={`${isRtl ? "float-left mr-2.5" : "float-right ml-2.5"} mt-[6px] text-[8.5px] text-[#8696A0] leading-none tabular-nums whitespace-nowrap`} dir="ltr">{t.demo.chat.guest1Time}</span>
                                <span>{t.demo.chat.guest1}</span>
                              </div>
                            </div>
                          </div>

                          {demoStep >= 1 && (
                            <div className="rgp-reveal flex justify-end">
                              <div className={`relative max-w-[88%] rounded-[10px] ${isRtl ? "rounded-tl-none" : "rounded-tr-none"} bg-[#005C4B] px-3 py-[7px] text-[12px] text-[#E9EDEF] shadow-[0_1px_0.5px_rgba(0,0,0,0.4)]`}>
                                <WaTail role="bot" isRtl={isRtl} color="#005C4B" />
                                <div className="flow-root leading-[1.38]">
                                  <span className={`${isRtl ? "float-left mr-2" : "float-right ml-2"} mt-[6px] inline-flex items-center gap-[3px] text-[8.5px] text-white/65 leading-none tabular-nums whitespace-nowrap`} dir="ltr">
                                    <span>{t.demo.chat.bot1Time}</span><WaDoubleCheck />
                                  </span>
                                  <span>{t.demo.chat.bot1}</span>
                                </div>
                              </div>
                            </div>
                          )}

                          {demoStep >= 2 && (
                            <>
                              <div className="rgp-reveal flex justify-start">
                                <div className={`relative max-w-[85%] rounded-[10px] ${isRtl ? "rounded-tr-none" : "rounded-tl-none"} bg-[#202C33] px-3 py-[7px] text-[12px] text-[#E9EDEF] shadow-[0_1px_0.5px_rgba(0,0,0,0.38)]`}>
                                  <WaTail role="guest" isRtl={isRtl} color="#202C33" />
                                  <div className="flow-root leading-[1.38]">
                                    <span className={`${isRtl ? "float-left mr-2.5" : "float-right ml-2.5"} mt-[6px] text-[8.5px] text-[#8696A0] leading-none tabular-nums whitespace-nowrap`} dir="ltr">{t.demo.chat.guest2Time}</span>
                                    <span>{t.demo.chat.guest2}</span>
                                  </div>
                                </div>
                              </div>

                              <div className="rgp-reveal flex flex-col items-end gap-1">
                                <div className={`relative w-[90%] rounded-[10px] ${isRtl ? "rounded-tl-none" : "rounded-tr-none"} bg-[#005C4B] shadow-[0_1px_0.5px_rgba(0,0,0,0.42)]`}>
                                  <WaTail role="bot" isRtl={isRtl} color="#024F41" />
                                  <div className={`px-3 py-1.5 bg-[#024F41] ${isRtl ? "rounded-tr-[10px]" : "rounded-tl-[10px]"} border-b border-white/[0.08] flex items-center gap-1.5 text-[10.5px] font-semibold text-[#E9EDEF]`}>
                                    <span className="w-3.5 h-3.5 rounded-full bg-[#00A884] text-[#04231b] flex items-center justify-center shrink-0"><Icon name="check" className="w-2.5 h-2.5" strokeWidth={3} /></span>
                                    <span className="truncate">{t.demo.bookedStamp}</span>
                                  </div>
                                  <div className="px-3 py-2 text-[12px] text-[#E9EDEF]">
                                    <div className="flow-root leading-[1.38]">
                                      <span className={`${isRtl ? "float-left mr-2" : "float-right ml-2"} mt-[6px] inline-flex items-center gap-[3px] text-[8.5px] text-white/65 leading-none tabular-nums whitespace-nowrap`} dir="ltr">
                                        <span>{t.demo.chat.bot2Time}</span><WaDoubleCheck />
                                      </span>
                                      <span>{t.demo.chat.bot2}</span>
                                    </div>
                                    {selectedDish && <div className="text-[10px] text-[#A8E6CF] mt-1.5 pt-1.5 border-t border-white/[0.08]">{selectedDish} · {t.demo.vegNote}</div>}
                                  </div>
                                </div>
                                <div className="w-[90%] rounded-[10px] bg-[#005C4B]/95 border border-white/[0.06] overflow-hidden divide-y divide-white/[0.08] shadow-[0_1px_0.5px_rgba(0,0,0,0.4)]">
                                  <div className="px-3 py-1 text-[8.5px] uppercase tracking-[0.12em] text-white/60 text-center">{t.demo.vegHeader}</div>
                                  {t.demo.vegItems.map((item) => (
                                    <button key={item} type="button" onClick={() => setSelectedDish(selectedDish === item ? null : item)} className={`w-full px-3 py-1.5 text-[11px] font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${selectedDish === item ? "bg-[#024F41] text-[#25D366]" : "text-[#53BDEB] hover:bg-black/15"}`}>
                                      {selectedDish === item && <Icon name="check" className="w-3 h-3" strokeWidth={2.5} />}<span>{item}</span>
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </>
                          )}
                        </>
                      ) : (
                        <div className="rgp-reveal space-y-2 pt-0.5">
                          <div className="mx-auto w-fit rounded-md bg-[#182229] px-2.5 py-[2.5px] text-[9px] font-medium text-[#8696A0] shadow-[0_1px_0.5px_rgba(0,0,0,0.3)]">{t.demo.reviewKicker}</div>
                          <div className="flex justify-start">
                            <div className={`relative max-w-[90%] rounded-[10px] ${isRtl ? "rounded-tr-none" : "rounded-tl-none"} bg-[#202C33] px-3 py-2 shadow-[0_1px_0.5px_rgba(0,0,0,0.38)]`}>
                              <WaTail role="guest" isRtl={isRtl} color="#202C33" />
                              <div className="rounded-md bg-black/25 border-s-[3px] border-[#00A884] px-2.5 py-1.5 mb-1.5">
                                <div className="flex items-center gap-0.5 text-[#FBBF24] mb-0.5" aria-label={t.demo.reviewStarsLabel}>{[1, 2, 3, 4, 5].map((n) => <Icon key={n} name="starFilled" className="w-3 h-3" />)}</div>
                                <div className="text-[12px] font-medium text-[#E9EDEF]">{t.demo.reviewQuote}</div>
                              </div>
                              <div className="text-[8.5px] text-[#8696A0] text-end tabular-nums" dir="ltr">{isRtl ? "9:12 ص" : "9:12 am"}</div>
                            </div>
                          </div>
                          <div className="flex justify-end">
                            <div className={`relative w-[92%] rounded-[10px] ${isRtl ? "rounded-tl-none" : "rounded-tr-none"} border border-dashed ${draftApproved ? "border-[#00A884]/70 bg-[#005C4B]" : "border-white/20 bg-[#005C4B]/90"} shadow-[0_1px_0.5px_rgba(0,0,0,0.42)]`}>
                              <WaTail role="bot" isRtl={isRtl} color="#005C4B" />
                              <div className="px-3 py-2.5">
                                <div className="flex items-center justify-between gap-2 mb-1.5">
                                  <span className="text-[9px] uppercase tracking-[0.1em] text-[#A8E6CF] font-semibold">{t.demo.draftLabel}</span>
                                  <span className={`text-[8.5px] px-2 py-0.5 rounded-full font-medium ${draftApproved ? "bg-[#00A884]/25 text-[#A8E6CF]" : "bg-black/30 text-[#E9EDEF]"}`}>{draftApproved ? t.demo.statusApproved : t.demo.statusWaiting}</span>
                                </div>
                                <p className="text-[11.5px] text-[#E9EDEF] leading-relaxed">{t.demo.draftText}</p>
                                <p className="text-[9px] text-white/60 mt-1">{t.demo.draftDisclaimer}</p>
                              </div>
                              <button type="button" onClick={() => setDraftApproved((v) => !v)} className={`w-full border-t border-white/[0.1] px-3 py-2 text-[11.5px] font-medium flex items-center justify-center gap-1.5 rounded-b-[9px] transition-colors cursor-pointer ${draftApproved ? "text-[#A8E6CF] hover:bg-black/15" : "text-[#53BDEB] hover:bg-black/15"}`}>
                                <Icon name={draftApproved ? "replay" : "check"} className="w-3.5 h-3.5" /><span>{draftApproved ? t.demo.unapproveBtn : t.demo.approveBtn}</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* User-sent interactive messages */}
                      {customMessages.map((msg, idx) => {
                        const prevRole = idx === 0 ? (demoStep === 0 ? "guest" : "bot") : customMessages[idx - 1].role;
                        const showTail = prevRole !== msg.role;
                        const isGuest = msg.role === "guest";
                        return (
                          <div key={msg.id} className={`rgp-reveal flex ${isGuest ? "justify-start" : "justify-end"} ${showTail ? "mt-2" : "!mt-1"}`}>
                            <div className={`relative max-w-[88%] rounded-[10px] ${showTail ? (isGuest ? (isRtl ? "rounded-tr-none" : "rounded-tl-none") : (isRtl ? "rounded-tl-none" : "rounded-tr-none")) : ""} ${isGuest ? "bg-[#202C33]" : "bg-[#005C4B]"} px-3 py-[7px] text-[12px] text-[#E9EDEF] shadow-[0_1px_0.5px_rgba(0,0,0,0.38)]`}>
                              {showTail && <WaTail role={msg.role} isRtl={isRtl} color={isGuest ? "#202C33" : "#005C4B"} />}
                              <div className="flow-root leading-[1.38]">
                                <span className={`${isRtl ? "float-left mr-2" : "float-right ml-2"} mt-[6px] inline-flex items-center gap-[3px] text-[8.5px] ${isGuest ? "text-[#8696A0]" : "text-white/65"} leading-none tabular-nums whitespace-nowrap`} dir="ltr">
                                  <span>{msg.time}</span>{!isGuest && <WaDoubleCheck />}
                                </span>
                                <span>{msg.text}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}

                      {botTyping && (
                        <div className="flex justify-end">
                          <div className={`relative rounded-[10px] ${isRtl ? "rounded-tl-none" : "rounded-tr-none"} bg-[#005C4B] px-3.5 py-2.5 flex items-center gap-1 shadow-[0_1px_0.5px_rgba(0,0,0,0.4)]`}>
                            <WaTail role="bot" isRtl={isRtl} color="#005C4B" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[#A8E6CF] animate-pulse" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[#A8E6CF] animate-pulse delay-100" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[#A8E6CF] animate-pulse delay-200" />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Quick Reply Chips */}
                    <div className="px-2.5 py-1.5 bg-[#0B141A] border-t border-white/[0.06] flex gap-1.5 overflow-x-auto no-scrollbar">
                      {t.demo.quickReplies.map((chip) => (
                        <button key={chip} type="button" onClick={() => sendInteractiveMessage(chip)} className="shrink-0 px-2.5 py-1 rounded-full bg-[#182229] border border-[#00A884]/35 hover:border-[#00A884] text-[10px] font-medium text-[#53BDEB] transition-colors cursor-pointer">
                          {chip}
                        </button>
                      ))}
                    </div>

                    {/* Authentic iOS WhatsApp Message Composer */}
                    <form onSubmit={(e) => { e.preventDefault(); sendInteractiveMessage(chatInput); }} className="px-2 pt-1.5 pb-2 bg-[#161E23] border-t border-white/[0.05]">
                      <div className="flex items-center gap-1.5">
                        <button type="button" onClick={() => chatInputRef.current?.focus({ preventScroll: true })} aria-label="Attach" className="text-[#E9EDEF] text-[24px] font-light leading-none px-1 cursor-pointer select-none">+</button>
                        <div className="flex-1 min-w-0 h-[34px] rounded-full bg-[#2A3942] px-3 flex items-center gap-1.5">
                          <input
                            ref={chatInputRef}
                            type="text"
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            placeholder={t.demo.inputPlaceholder}
                            className="flex-1 min-w-0 bg-transparent focus:outline-none text-[12px] text-[#E9EDEF] placeholder:text-[#8696A0]"
                          />
                          <WaStickerIcon className="w-[15px] h-[15px]" />
                        </div>
                        {chatInput.trim() ? (
                          <button type="submit" aria-label="Send message" className="w-[34px] h-[34px] rounded-full bg-[#00A884] hover:bg-[#06be96] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer">
                            <WaSendIcon className={`w-[16px] h-[16px] ${flipX}`} />
                          </button>
                        ) : (
                          <div className="flex items-center gap-2 px-1 text-[#E9EDEF] shrink-0">
                            <button type="button" onClick={() => chatInputRef.current?.focus({ preventScroll: true })} aria-label="Camera" className="cursor-pointer"><WaCameraIcon className="w-[18px] h-[18px]" /></button>
                            <button type="button" onClick={() => chatInputRef.current?.focus({ preventScroll: true })} aria-label="Voice message" className="cursor-pointer"><WaMicIcon className="w-[18px] h-[18px]" /></button>
                          </div>
                        )}
                      </div>
                      <div aria-hidden="true" className="flex justify-center pt-2.5"><span className="w-[104px] h-[3.5px] rounded-full bg-white/80" /></div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03: WHAT YOU GET (4-CARD ASYMMETRIC BENTO) */}
        <section className={`${wrapCls} py-16 sm:py-24 border-t border-[var(--border-subtle)]`}>
          <div className="mb-10">
            <div className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent-ember)] mb-2">{t.pack.kicker}</div>
            <h2 className={`font-display uppercase text-white ${isRtl ? "text-4xl sm:text-5xl leading-tight" : "text-5xl sm:text-6xl lg:text-7xl leading-[0.88]"}`}>{t.pack.heading}</h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-3">{t.pack.subtext}</p>
          </div>
          <div className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.96fr)_minmax(0,1fr)] gap-4 sm:gap-5">
              <BentoPackCard card={t.pack.cards[0]} flushBottom>
                <WhatsAppPhoneMockup m={t.pack.mockups} isRtl={isRtl} />
              </BentoPackCard>
              <BentoPackCard card={t.pack.cards[1]}>
                <GoogleReviewMockup m={t.pack.mockups} isRtl={isRtl} approved={reviewMockApproved} onToggleApprove={() => setReviewMockApproved((v) => !v)} />
              </BentoPackCard>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.96fr)] gap-4 sm:gap-5">
              <BentoPackCard card={t.pack.cards[2]}>
                <InstagramPostMockup m={t.pack.mockups} isRtl={isRtl} approved={igMockApproved} onToggleApprove={() => setIgMockApproved((v) => !v)} />
              </BentoPackCard>
              <BentoPackCard card={t.pack.cards[3]}>
                <MonthlyAnalyticsMockup m={t.pack.mockups} isRtl={isRtl} />
              </BentoPackCard>
            </div>
          </div>
          <p className="text-[11px] text-[var(--text-muted)] mt-4 text-end">{t.pack.illustrativeNote}</p>
        </section>

        {/* SECTION 04: FIT & ONBOARDING INPUTS */}
        <section className={`${wrapCls} py-16 sm:py-24 border-t border-[var(--border-subtle)]`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] p-7 sm:p-10">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent-ember)] mb-2">{t.fit.whoKicker}</div>
              <h2 className={`font-display uppercase text-[var(--text-white)] mb-8 ${isRtl ? "text-3xl sm:text-4xl leading-tight" : "text-4xl sm:text-5xl leading-[0.9]"}`}>{t.fit.whoHeading}</h2>
              <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                {t.fit.whoItems.map((item, idx) => (
                  <li key={item} className="py-4 sm:py-5 flex items-center justify-between gap-4 group">
                    <div className="flex items-center gap-4">
                      <span className="font-display text-2xl leading-none text-[var(--text-muted)] group-hover:text-[var(--accent-ember)] transition-colors w-6 shrink-0">{`0${idx + 1}`}</span>
                      <span className="text-sm sm:text-base text-[var(--text-primary)] group-hover:text-[var(--text-white)] transition-colors">{item}</span>
                    </div>
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--border-dashed)] group-hover:bg-[var(--accent-ember)] transition-colors shrink-0" />
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent-ember)]">{t.fit.needsKicker}</span>
                  <span className="text-xs font-medium text-[var(--text-secondary)] tabular-nums">{readyCount} / 4 {t.fit.readyLabel}</span>
                </div>
                <h2 className={`font-display uppercase text-[var(--text-white)] mb-2 ${isRtl ? "text-3xl sm:text-4xl leading-tight" : "text-4xl sm:text-5xl leading-[0.9]"}`}>{t.fit.needsHeading}</h2>
                <p className="text-xs text-[var(--text-muted)] mb-6">{t.fit.needsHint}</p>
                <div className="space-y-3">
                  {t.fit.needsItems.map((item) => {
                    const checked = Boolean(checkedInputs[item.num]);
                    return (
                      <button key={item.num} type="button" onClick={() => setCheckedInputs((p) => ({ ...p, [item.num]: !p[item.num] }))} aria-pressed={checked} className={`w-full text-start rounded-xl border px-4 py-3.5 flex items-center gap-4 transition-all cursor-pointer ${checked ? "rgp-active-node border-[var(--accent-ember)] text-[var(--text-white)]" : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-dashed)]"}`}>
                        <span className={`font-display text-3xl leading-none w-7 shrink-0 ${checked ? "text-[var(--accent-ember)]" : "text-[var(--text-muted)]"}`}>{item.num}</span>
                        <span className="text-sm leading-snug flex-1">{item.text}</span>
                        <span className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${checked ? "bg-[var(--accent-terracotta)] border-[var(--accent-ember)] text-[var(--text-white)]" : "border-[var(--border-dashed)] text-transparent"}`}><Icon name="check" className="w-3 h-3" /></span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="mt-6 pt-5 border-t border-[var(--border-subtle)]">
                <div className="h-1 w-full rounded-full bg-[var(--bg-elevated)] overflow-hidden mb-2.5"><div className="h-full bg-[var(--accent-ember)] transition-all duration-500 rounded-full" style={{ width: `${(readyCount / 4) * 100}%` }} /></div>
                <div className="text-xs text-[var(--text-secondary)]">{readyCount === 4 ? t.fit.readyComplete : `${readyCount} / 4 ${t.fit.readyLabel}`}</div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 05: 3-STEP SETUP */}
        <section className={`${wrapCls} py-16 sm:py-24 border-t border-[var(--border-subtle)]`}>
          <div className="mb-12">
            <div className="text-[11px] uppercase tracking-[0.22em] text-[var(--accent-ember)] mb-2">{t.setup.kicker}</div>
            <h2 className={`font-display uppercase text-[var(--text-white)] ${isRtl ? "text-4xl sm:text-5xl leading-tight" : "text-5xl sm:text-6xl lg:text-7xl leading-[0.88]"}`}>{t.setup.heading}</h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-3">{t.setup.subtext}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[var(--border-subtle)] divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)]">
            {t.setup.steps.map((step, idx) => (
              <div key={step.num} onMouseEnter={() => setActiveSetupStep(idx)} onClick={() => setActiveSetupStep(idx)} className="py-10 md:px-8 first:md:ps-0 last:md:pe-0 cursor-pointer flex flex-col justify-between min-h-[260px]">
                <div>
                  <div className={`font-display leading-none mb-6 rgp-stroke-num ${idx === activeSetupStep ? "is-active" : ""} ${isRtl ? "text-6xl sm:text-7xl" : "text-8xl sm:text-9xl"}`} dir="ltr">{step.num}</div>
                  <h3 className="text-xl font-semibold text-[var(--text-white)] mb-3">{step.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">{step.desc}</p>
                </div>
                <div className="mt-8 h-px w-full bg-[var(--border-subtle)] relative overflow-hidden"><div className={`absolute inset-y-0 start-0 bg-[var(--accent-ember)] transition-all duration-500 ${idx === activeSetupStep ? "w-full" : "w-10"}`} /></div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 06: CLEAR MONTHLY QUOTE BAND */}
        <section id="quote" className={`${wrapCls} py-16 sm:py-24 border-t border-[var(--border-subtle)]`}>
          <div className="relative rounded-[24px] bg-[var(--bg-base)] border border-white/[0.09] overflow-hidden shadow-[0_32px_95px_rgba(0,0,0,0.86)]">
            {/* Subtle architectural grid & warm ember/bronze ambience */}
            <div aria-hidden="true" className="rgp-hero-grid pointer-events-none absolute inset-0 opacity-60" style={{ maskImage: "radial-gradient(ellipse 80% 75% at 50% 20%, #000 18%, transparent 82%)", WebkitMaskImage: "radial-gradient(ellipse 80% 75% at 50% 20%, #000 18%, transparent 82%)" }} />
            <div aria-hidden="true" className="pointer-events-none absolute -top-40 -start-24 w-[520px] h-[380px] rounded-full blur-3xl opacity-45" style={{ background: "radial-gradient(circle, rgba(238,85,50,0.28) 0%, rgba(125,52,34,0.16) 46%, transparent 74%)" }} />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-36 -end-20 w-[480px] h-[340px] rounded-full blur-3xl opacity-35" style={{ background: "radial-gradient(circle, rgba(94,73,57,0.52) 0%, rgba(238,85,50,0.1) 52%, transparent 76%)" }} />
            <div aria-hidden="true" className="pointer-events-none absolute top-0 left-[8%] right-[8%] h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.26), transparent)" }} />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 p-6 sm:p-10 lg:p-12 xl:p-14 items-stretch">
              {/* Left Column: Editorial Headline + Itemized Pack Manifest */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-7">
                <div>
                  <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[var(--accent-ember)] mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ember)] shadow-[0_0_8px_rgba(238,85,50,0.85)]" />
                    <span>{t.quote.kicker}</span>
                  </div>
                  <h2 className={`font-display uppercase tracking-wide ${isRtl ? "text-4xl sm:text-5xl xl:text-[54px] leading-tight" : "text-[clamp(2.9rem,4.4vw,4.9rem)] leading-[0.88]"}`}>
                    <span className="block text-[var(--text-white)]">{t.quote.headingLine1}</span>
                    <span className="block text-[#fff1ec] rgp-headline-glow">{t.quote.headingLine2}</span>
                  </h2>
                  <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] mt-4 leading-relaxed max-w-md">{t.quote.subtext}</p>
                </div>

                {/* Recessed Glass Manifest: What Every Quote Includes */}
                <div className="rounded-2xl bg-black/28 border border-white/[0.09] backdrop-blur-md p-5 sm:p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_18px_40px_rgba(0,0,0,0.45)] flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/[0.08]">
                    <span className="text-[9.5px] uppercase tracking-[0.16em] text-[#adb2bc] font-medium">{t.quote.includedKicker}</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7d3422]/30 border border-[var(--accent-ember)]/45 px-2.5 py-0.5 text-[8.5px] uppercase tracking-[0.12em] font-semibold text-[#ffb39c] whitespace-nowrap">
                      <span className="w-1 h-1 rounded-full bg-[var(--accent-ember)]" />
                      {t.quote.includedBadge}
                    </span>
                  </div>

                  <div>
                    <div className="text-xl sm:text-2xl font-semibold text-[var(--text-white)] tracking-tight leading-tight">{t.quote.pricingAnchorTitle}</div>
                    <div className="text-xs text-[var(--text-muted)] mt-1">{t.quote.pricingAnchorSub}</div>
                  </div>

                  <ul className="divide-y divide-white/[0.06] border-y border-white/[0.07]">
                    {t.quote.includedItems.map((item) => {
                      const iconMeta = item.id === "bot"
                        ? { name: "whatsapp", cls: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25" }
                        : item.id === "reviews"
                          ? { name: "star", cls: "text-amber-300 bg-amber-500/10 border-amber-500/25" }
                          : item.id === "social"
                            ? { name: "instagram", cls: "text-[#ff8868] bg-[#ee5532]/10 border-[#ee5532]/25" }
                            : { name: "barChart", cls: "text-sky-300 bg-sky-500/10 border-sky-500/25" };
                      return (
                        <li key={item.id} className="py-3 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <span className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${iconMeta.cls}`}>
                              <Icon name={iconMeta.name} className="w-3.5 h-3.5" strokeWidth={1.9} />
                            </span>
                            <div className="min-w-0">
                              <div className="text-[13px] font-medium text-[var(--text-white)] leading-tight truncate">{item.title}</div>
                              <div className="text-[11px] text-[var(--text-muted)] leading-snug mt-0.5 truncate">{item.desc}</div>
                            </div>
                          </div>
                          <span className="shrink-0 rounded-full bg-white/[0.05] border border-white/[0.09] px-2.5 py-0.5 text-[10px] font-medium text-[#d5d9e0] whitespace-nowrap" dir="auto">{item.tag}</span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-0.5">
                    {t.quote.assurances.map((a) => (
                      <div key={a.label} className="rounded-xl bg-white/[0.03] border border-white/[0.07] px-3 py-2.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-white)] leading-tight">
                          <Icon name="check" className="w-3 h-3 text-[var(--accent-ember)] shrink-0" strokeWidth={2.6} />
                          <span className="truncate">{a.label}</span>
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)] mt-1 ps-[18px] leading-tight">{a.sub}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Quote Builder + Authentic WhatsApp Message Preview */}
              <div className="lg:col-span-7 relative rounded-2xl bg-[#14151a]/92 border border-white/[0.11] backdrop-blur-md p-5 sm:p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_22px_54px_rgba(0,0,0,0.62)] flex flex-col justify-between gap-5 overflow-hidden">
                <div aria-hidden="true" className="pointer-events-none absolute top-0 left-[12%] right-[12%] h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.34), transparent)" }} />

                {/* Builder Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-white/[0.08]">
                  <span className="text-sm font-semibold text-[var(--text-white)]">{t.quote.builderTitle}</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] border border-white/[0.12] px-3 py-1 text-[10.5px] font-medium text-[#e0e3e9] whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ember)]" />
                    <span>{t.quote.venueTypes.find((x) => x.id === quoteVenue)?.label}</span>
                    <span className="text-white/30">·</span>
                    <span>{t.quote.branchCounts.find((x) => x.id === quoteBranches)?.label}</span>
                  </span>
                </div>

                {/* Step 01: Venue Type Selector Cards */}
                <div className="space-y-2">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    <span className="text-[var(--accent-ember)] font-semibold me-1.5" dir="ltr">01</span>{t.quote.venueLabel}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {t.quote.venueTypes.map((o) => {
                      const on = quoteVenue === o.id;
                      return (
                        <button
                          key={o.id}
                          type="button"
                          onClick={() => setQuoteVenue(o.id)}
                          aria-pressed={on}
                          className={`group rounded-xl border px-3.5 py-3 flex items-center justify-between gap-2.5 text-start transition-all cursor-pointer ${on ? "rgp-active-node border-[var(--accent-ember)] text-white shadow-[0_8px_22px_rgba(238,85,50,0.14)]" : "bg-[var(--bg-void)]/80 border-white/[0.09] text-[var(--text-secondary)] hover:text-white hover:border-white/[0.2]"}`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${on ? "bg-[var(--accent-ember)]/18 border-[var(--accent-ember)]/50 text-[#ff9f86]" : "bg-white/[0.04] border-white/[0.08] text-[var(--text-muted)] group-hover:text-white"}`}>
                              {o.id === "restaurant" ? (
                                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 16h16M6 16a6 6 0 0 1 12 0M12 7v3M10 7h4" /></svg>
                              ) : o.id === "cloud" ? (
                                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8zM9 8V6a3 3 0 0 1 6 0v2" /></svg>
                              ) : (
                                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="5.5" width="7.5" height="14.5" rx="1.2" /><rect x="13" y="9.5" width="7.5" height="10.5" rx="1.2" /><path d="M7 9.5h.5M7 13.5h.5M16.5 13.5h.5" /></svg>
                              )}
                            </span>
                            <span className="text-xs font-medium leading-tight">{o.label}</span>
                          </div>
                          <span className={`w-3.5 h-3.5 rounded-full border shrink-0 flex items-center justify-center transition-colors ${on ? "border-[var(--accent-ember)] bg-[var(--accent-ember)]" : "border-white/25"}`}>
                            {on && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 02: Branches Segmented Control + Dynamic Scope Note */}
                <div className="space-y-2">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    <span className="text-[var(--accent-ember)] font-semibold me-1.5" dir="ltr">02</span>{t.quote.branchLabel}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 rounded-xl bg-[var(--bg-void)]/90 border border-white/[0.08] p-1">
                    {t.quote.branchCounts.map((o) => {
                      const on = quoteBranches === o.id;
                      return (
                        <button
                          key={o.id}
                          type="button"
                          onClick={() => setQuoteBranches(o.id)}
                          aria-pressed={on}
                          className={`rounded-lg py-2 px-3 text-xs font-medium transition-all cursor-pointer border ${on ? "bg-[var(--bg-elevated)] border-[var(--accent-ember)]/70 text-[var(--text-white)] shadow-[0_4px_14px_rgba(0,0,0,0.45)]" : "border-transparent text-[var(--text-secondary)] hover:text-white hover:bg-white/[0.03]"}`}
                        >
                          {o.label}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)] leading-snug">{t.quote.branchMeta[quoteBranches]}</p>
                </div>

                {/* Step 03: Optional Venue Name & City */}
                <div className="space-y-2">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    <span className="text-[var(--accent-ember)] font-semibold me-1.5" dir="ltr">03</span>{t.quote.detailsLabel} <span className="normal-case tracking-normal text-white/35">({t.quote.optionalLabel})</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={quoteName}
                      onChange={(e) => setQuoteName(e.target.value)}
                      placeholder={t.quote.namePlaceholder}
                      aria-label={t.quote.namePlaceholder}
                      className="w-full rounded-xl bg-[var(--bg-void)] border border-white/[0.1] focus:border-[var(--accent-ember)] focus:outline-none px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors"
                    />
                    <input
                      type="text"
                      value={quoteCity}
                      onChange={(e) => setQuoteCity(e.target.value)}
                      placeholder={t.quote.cityPlaceholder}
                      aria-label={t.quote.cityPlaceholder}
                      className="w-full rounded-xl bg-[var(--bg-void)] border border-white/[0.1] focus:border-[var(--accent-ember)] focus:outline-none px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors"
                    />
                  </div>
                </div>

                {/* Step 04: Optional Priorities */}
                <div className="space-y-2">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    <span className="text-[var(--accent-ember)] font-semibold me-1.5" dir="ltr">04</span>{t.quote.prioritiesLabel} <span className="normal-case tracking-normal text-white/35">({t.quote.optionalLabel})</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {t.quote.focusOptions.map((opt) => {
                      const on = quoteFocus.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => toggleQuoteFocus(opt.id)}
                          aria-pressed={on}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-medium border transition-colors cursor-pointer ${on ? "bg-[var(--accent-terracotta)]/55 border-[var(--accent-ember)] text-white" : "bg-[var(--bg-void)]/75 border-white/[0.1] text-[var(--text-secondary)] hover:text-white hover:border-white/[0.22]"}`}
                        >
                          {on && <Icon name="check" className="w-3 h-3 text-[#ffb39c]" strokeWidth={2.6} />}
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Authentic Live WhatsApp Quote Message Preview */}
                <div className="rounded-xl overflow-hidden border border-white/[0.11] shadow-[0_14px_34px_rgba(0,0,0,0.5)]">
                  <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[#161E23] border-b border-white/[0.07]">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-6 h-6 rounded-full bg-[var(--accent-terracotta)] border border-white/[0.14] text-white flex items-center justify-center font-display text-sm leading-none pt-0.5 shrink-0">b</span>
                      <div className="min-w-0 leading-tight">
                        <div className="flex items-center gap-1">
                          <span className="text-[11px] font-semibold text-[#E9EDEF] truncate">{t.quote.previewTo}</span>
                          <WaVerifiedBadge className="w-3 h-3" />
                        </div>
                        <div className="text-[9px] text-[#8696A0] truncate" dir="ltr">{CONTACT.phoneDisplay}</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={async () => { if (await copyTextSafely(prefilledQuoteMessage)) showToast(t.quote.copiedToast); }}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.14] hover:border-[var(--accent-ember)] text-[10.5px] font-medium text-[#E9EDEF] hover:text-white transition-colors cursor-pointer shrink-0"
                    >
                      <Icon name="copy" className="w-3 h-3" /><span>{t.quote.copyBtn}</span>
                    </button>
                  </div>
                  <div className="px-3.5 py-3 flex justify-end" style={WA_WALLPAPER_STYLE}>
                    <div className={`relative max-w-[94%] sm:max-w-[88%] rounded-[10px] ${isRtl ? "rounded-tl-none" : "rounded-tr-none"} bg-[#005C4B] px-3 py-2 shadow-[0_1px_1px_rgba(0,0,0,0.45)]`}>
                      <WaTail role="bot" isRtl={isRtl} color="#005C4B" />
                      <div className="flow-root text-xs leading-[1.45] text-[#E9EDEF] break-words">
                        <span className={`${isRtl ? "float-left mr-2" : "float-right ml-2"} mt-[6px] inline-flex items-center gap-[3px] text-[8.5px] text-white/65 leading-none tabular-nums whitespace-nowrap`} dir="ltr">
                          <span>{isRtl ? "الآن" : "Now"}</span>
                          <WaDoubleCheck className="w-[12px] h-[8.5px]" />
                        </span>
                        <span>{prefilledQuoteMessage}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Primary & Secondary Action Dock */}
                <div className="space-y-3 pt-0.5">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                    <a href={prefilledQuoteWaHref} target="_blank" rel="noopener noreferrer" className="rgp-aurora-btn flex-1 inline-flex items-center justify-center gap-2 rounded-full text-[var(--text-white)] text-sm font-medium px-6 py-3.5 transition-all hover:-translate-y-0.5">
                      <Icon name="whatsapp" className="w-4 h-4 text-[var(--accent-ember)]" />
                      <span>{t.quote.primaryCta}</span>
                    </a>
                    <button type="button" onClick={() => setModalOpen(true)} className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--bg-surface)] border border-[var(--border-orbit)] hover:border-[var(--accent-ember)] text-[var(--text-white)] text-sm font-medium px-6 py-3.5 transition-colors cursor-pointer whitespace-nowrap">
                      <span>{t.quote.secondaryCta}</span>
                      <Icon name="arrowUpRight" className={`w-4 h-4 ${flipX}`} />
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)] px-1">
                    <a href={CONTACT.siteUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[var(--text-white)] underline underline-offset-4 decoration-[var(--border-dashed)] hover:decoration-[var(--accent-ember)] transition-colors">
                      <span>{t.quote.freeCheckCta}</span>
                      <Icon name="arrowUpRight" className={`w-3 h-3 ${flipX}`} />
                    </a>
                    <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Restaurant Growth Pack Quote Request")}&body=${encodeURIComponent(prefilledQuoteMessage)}`} className="inline-flex items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--text-white)] transition-colors">
                      <Icon name="mail" className="w-3.5 h-3.5 text-[var(--accent-ember)]" />
                      <span>{t.quote.emailHint}</span>
                      <span dir="ltr" className="text-[var(--text-secondary)]">{CONTACT.email}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FLOATING DUAL CONVERSION PILL */}
      <div className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-30 transition-all duration-300 ${showFloating && !modalOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"}`}>
        <div className="rgp-glass-pill flex items-center gap-2 p-1.5 rounded-full backdrop-blur-md border border-[var(--border-orbit)] shadow-[0_18px_50px_rgba(0,0,0,0.82)]">
          <button type="button" onClick={() => setModalOpen(true)} className="rgp-aurora-btn inline-flex items-center gap-2 rounded-full text-[var(--text-white)] text-xs sm:text-sm font-medium px-4 sm:px-5 py-2.5 transition-all cursor-pointer whitespace-nowrap">{t.floating.start}</button>
          <a href={prefilledQuoteWaHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-orbit)] hover:border-[var(--accent-ember)] text-[var(--text-primary)] hover:text-[var(--text-white)] text-xs sm:text-sm font-medium px-4 py-2.5 transition-colors whitespace-nowrap"><Icon name="whatsapp" className="w-3.5 h-3.5 text-[var(--accent-ember)]" />{t.floating.whatsapp}</a>
        </div>
      </div>

      {/* TOAST & PROJECT BRIEF MODAL */}
      {toastMsg && (
        <div role="status" aria-live="polite" className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--accent-ember)] text-xs font-medium text-[var(--text-white)] shadow-[0_12px_36px_rgba(0,0,0,0.78)] flex items-center gap-2">
          <Icon name="check" className="w-3.5 h-3.5 text-[var(--accent-ember)]" /><span>{toastMsg}</span>
        </div>
      )}
      <ProjectModal open={modalOpen} onClose={() => setModalOpen(false)} t={t} initialVenue={quoteVenue} initialBranches={quoteBranches} showToast={showToast} />
    </div>
  );
}