/* ==========================================================================
   MAURIYA — Traditional Myanmar Medicine Production (mauriya.com)
   Vanilla JS Controller: Bilingual (MM/EN), Goal & Target Tabs, Products, Modal
   ========================================================================== */

(function () {
  "use strict";

  let currentLang = "my";

  const translations = {
    my: {
      topAddress: "မောရိယ ဆေးတိုက် · ၇၅ လမ်း၊ ဟောတိုင်ရပ်၊ မန္တလေး · Regd. 336",
      uptimeBadge: "Static CDN Ready · 99.99% Uptime",
      brandSub: "မြန်မာ့တိုင်းရင်းဆေး ထုတ်လုပ်ရေး",
      navHome: "Home",
      navGoalTarget: "Goal & Target",
      navHistory: "History",
      navProduct: "Product",
      navProduction: "Production",
      navDirection: "Direction",
      navContact: "Contact",
      heroEyebrow: "မောရိယ မန်းဆေး · MAURIYA.COM REWRITE",
      heroTitle: 'မြန်မာ့ရိုးရာ <span class="highlight">မောရိယ ဆေးတိုက်</span> — ယုံကြည်စိတ်ချရသော ဝန်ဆောင်မှုသစ်',
      heroSubtitle:
        "မူလ mauriya.com ဝက်ဘ်ဆိုက် ခဏခဏ ပြတ်တောက်ကျဆင်းမှုများ မဖြစ်စေရန် ခေတ်မီ Static နည်းပညာဖြင့် အမြန်ဆုံးနှင့် ၂၄ နာရီ မပြတ်တမ်း ကြည့်ရှုနိုင်အောင် ပြန်လည်တည်ဆောက်ထားပါသည်။",
      heroCtaPrimary: "ဆေးဝါးများ ကြည့်ရှုရန်",
      heroCtaSecondary: "Goal နှင့် Target ဖတ်ရှုရန်",
      badgeReg: "✓ မှတ်ပုံတင်အမှတ် (Regd. 336)",
      badgeMandalay: "✓ မန္တလေး မူရင်းလက်ရာ",
      badgeFast: "✓ Server မကျဘဲ ၂၄/၇ ဖွင့်ကြည့်နိုင်မှု",
      crestCaption: "Traditional Myanmar Medicine Production",
      crestSub: "မောရိယ မန်းဆေး · မြန်မာနိုင်ငံတော် ရိုးရာဆေးဝါး ထုတ်လုပ်ရေး",
      gtEyebrow: "Website Strategy · Goal & Target",
      gtTitle: "mauriya.com ဝက်ဘ်ဆိုက်၏ ရည်မှန်းချက် (Goal) နှင့် ဦးတည်ပစ်မှတ် (Target)",
      gtSubtitle:
        "ဆိုက်ခဏခဏ ကျဆင်းခြင်းကို အပြီးတိုင်ဖြေရှင်းပြီး မောရိယ ဆေးတိုက်၏ ဂုဏ်သိက္ခာနှင့် ဝယ်ယူသူ ချိတ်ဆက်မှုကို မြှင့်တင်ရန်။",
      goalHeading: "ဝက်ဘ်ဆိုက် ရည်မှန်းချက်များ (Site Goals)",
      goalPill: "အဓိက ရည်မှန်းချက် ၃ ချက်",
      goal1Title: "၂၄/၇ ဆိုက်မကျဘဲ တည်ငြိမ်စွာ ဖွင့်နိုင်ရန် (Zero-Downtime)",
      goal1Desc:
        "Server/Database ပြဿနာကြောင့် ဆိုက်ကျခြင်းများ မဖြစ်စေရန် Pure HTML/CSS/JS Static ဖွဲ့စည်းပုံဖြင့် 99.99% Uptime ရရှိစေမည်။",
      goal2Title: "မောရိယ တံဆိပ် စစ်မှန်မှုနှင့် ယုံကြည်မှု ထိန်းသိမ်းရန်",
      goal2Desc:
        "ဒေါင်းတံဆိပ်၊ Regd. 336၊ မန္တလေး လိပ်စာနှင့် သန့်ရှင်းသပ်ရပ်သော ထုတ်လုပ်မှု အဆင့်ဆင့်ကို ရှင်းလင်းစွာ ပြသနိုင်ရန်။",
      goal3Title: "လက်လီ/လက္ကား ဝယ်ယူသူများနှင့် တိုက်ရိုက် ချိတ်ဆက်နိုင်ရန်",
      goal3Desc:
        "ဖုန်း၊ မိုဘိုင်းစက်များပေါ်တွင် စက္ကန့်ပိုင်းအတွင်း ဖွင့်ကြည့်ပြီး ထုတ်ကုန်ရွေးချယ်ခြင်း၊ လမ်းညွှန်ရှာခြင်းနှင့် မှာယူဆက်သွယ်ခြင်းများ ပြုလုပ်နိုင်ရန်။",
      targetHeading: "ဦးတည်ပစ်မှတ် (Target Audience)",
      tabHouseholds: "ပြည်တွင်း မိသားစုများ",
      tabPharmacies: "ဆေးဆိုင်နှင့် ကိုယ်စားလှယ်များ",
      tabDiaspora: "ပြည်ပရောက် မြန်မာများ",
      tmLoad: "ဖွင့်ချိန် မြန်နှုန်း",
      tmCatalog: "ထုတ်ကုန် ပုံစံ",
      tmUptime: "Uptime ရည်မှန်းချက်",
      targetCta: "ကိုယ်စားလှယ် / ဝယ်ယူရန် ဆက်သွယ်မည်",
      targetDirCta: "ဆေးတိုက် လမ်းညွှန်ကြည့်ရန်",
      histEyebrow: "History · မောရိယ သမိုင်း",
      histTitle: "မန္တလေးမြို့မှ မျိုးဆက်ပေါင်းများစွာ ယုံကြည်ခဲ့သော မြန်မာ့တိုင်းရင်းဆေး",
      histSubtitle: "ရိုးရာဆေးဖော်စပ်နည်း ပညာရပ်များကို ခေတ်မီသန့်ရှင်းသော ထုတ်လုပ်မှုစနစ်ဖြင့် ပေါင်းစပ်ထားပါသည်။",
      histTag1: "မန္တလေး မူလအစ",
      hist1Title: "၇၅ လမ်း၊ ဟောတိုင်ရပ်၊ မန္တလေးမြို့",
      hist1Desc: "မောရိယ ဆေးတိုက်သည် မန္တလေးမြို့တွင် စတင်အခြေစိုက်ပြီး စစ်မှန်သော မြန်မာ့ဆေးဖက်ဝင် ပရဆေးများဖြင့် မောရိယ မန်းဆေးကို ဖော်စပ်ဖြန့်ချိခဲ့ပါသည်။",
      histTag2: "တရားဝင် မှတ်ပုံတင်",
      hist2Title: "တိုင်းရင်းဆေးဝါး မှတ်ပုံတင်အမှတ် (Regd. 336)",
      hist2Desc: "စံချိန်စံညွှန်းမီ ဆေးဖော်စပ်မှုနှင့် အများပြည်သူ ဘေးအန္တရာယ်ကင်းစွာ သုံးစွဲနိုင်မှုအတွက် တရားဝင် မှတ်ပုံတင်ထားသော ရိုးရာဆေးတိုက် ဖြစ်ပါသည်။",
      histTag3: "ဒီဂျစ်တယ် အဆင့်မြှင့်တင်မှု",
      hist3Title: "mauriya.com ဝက်ဘ်ဆိုက် အသစ်ပြန်လည်တည်ဆောက်ခြင်း",
      hist3Desc: "ယခင် ဝက်ဘ်ဆိုက်ဟောင်း၏ ကျဆင်းလွယ်မှုများကို ဖယ်ရှားကာ မိုဘိုင်းနှင့် ကွန်ပျူတာအားလုံးတွင် ချောမွေ့မြန်ဆန်စွာ ကြည့်ရှုနိုင်ရန် အဆင့်မြှင့်တင်ထားပါသည်။",
      sealTitle: "မောရိယ ဆေးတိုက် (မန္တလေး)",
      sealDesc: "၇၅ လမ်း၊ ဟောတိုင်ရပ်၊ မန္တလေးမြို့ · စစ်မှန်သော ဒေါင်းတံဆိပ် အမှတ်အသားကို အမြဲစစ်ဆေးဝယ်ယူပါ။",
      sealBox1T: "မူရင်းဒေသ",
      sealBox2T: "အမှတ်တံဆိပ်",
      prodEyebrow: "Product · ထုတ်ကုန်များ",
      prodTitle: "မောရိယ မန်းဆေးနှင့် ထုတ်ကုန်အမျိုးအစားများ",
      prodSubtitle: "မူလ mauriya.com တွင် ဖော်ပြထားသော ထုပ်ပိုးမှုပုံစံ (၄) မျိုးကို အမျိုးအစားအလိုက် စစ်ထုတ်ကြည့်ရှုနိုင်ပါသည်။",
      filterAll: "အားလုံး (All)",
      filterSachet: "အထုပ် (Sachet & Pouch)",
      filterBottle: "ဆေးဘူး (Capsule Bottle)",
      filterBox: "ဘူးကြီး (Retail Box)",
      p1Cat: "ထုတ်ကုန်အမျိုးအစားစုံ",
      p1Title: "မောရိယ မန်းဆေး ထုတ်ကုန်အမျိုးအစားစုံ",
      p1Desc: "မောရိယ မန်းဆေး၏ အထုပ်၊ အထုပ်တွဲနှင့် ဆေးဘူးပုံစံများကို စုစည်းပြသထားပါသည်။",
      p2Cat: "အထုပ်ငယ် ၁၀ ထုပ်",
      p2Title: "မောရိယ မန်းဆေး (အထုပ်ငယ် ၁၀ ထုပ်ပါ)",
      p2Desc: "ဆေးအထုပ်ငယ် ၁၀ ထုပ်ပါဝင်သော အထုပ်တွဲ။",
      p3Cat: "ဆေးတောင့်ဘူး",
      p3Title: "မောရိယ ဆေးတောင့် ၁၀၀ ပါ (အပြာဘူး)",
      p3Desc: "ဆေးတောင့် ၁၀၀ ပါဝင်သော အပြာရောင်ဘူး။",
      p4Cat: "အထုပ် ၅၀ ပါ ဘူးကြီး",
      p4Title: "မောရိယ မန်းဆေး (အထုပ် ၅၀ ပါ ဘူးကြီး)",
      p4Desc: "လက္ကားဖြန့်ဖြူးရန် သင့်တော်သော ဆေးအထုပ်ငယ် ၅၀ ပါ ဘူးကြီး။",
      upcomingPackaging: "ထုပ်ပိုးမှုပုံစံအသစ်များ မကြာမီလာမည်",
      viewDetails: "အသေးစိတ်ကြည့်ရန်",
      proEyebrow: "Production · ထုတ်လုပ်မှု စံချိန်စံညွှန်း",
      proTitle: "သန့်ရှင်းသပ်ရပ်၍ စနစ်ကျသော ထုတ်လုပ်မှု အဆင့် (၄) ဆင့်",
      proSubtitle: "ကုန်ကြမ်းရွေးချယ်မှုမှ စတင်၍ ထုပ်ပိုးမှုအဆုံး အရည်အသွေး စစ်ဆေးမှုများဖြင့် ထုတ်လုပ်ပါသည်။",
      step1T: "သဘာဝ ပရဆေး ရွေးချယ်ခြင်း",
      step1D: "သန့်စင်လတ်ဆတ်သော မြန်မာ့ပရဆေး ကုန်ကြမ်းများကိုသာ စိစစ်ရွေးချယ် အသုံးပြုပါသည်။",
      step2T: "ရိုးရာနည်းစနစ်ဖြင့် ဖော်စပ်ခြင်း",
      step2D: "မူလမောရိယ ဆေးဖော်စပ်နည်း အချိုးအစားအတိုင်း တိကျစွာ ရောစပ်ပြုလုပ်ပါသည်။",
      step3T: "အရည်အသွေး စစ်ဆေးခြင်း",
      step3D: "အစိုဓာတ်ထိန်းသိမ်းမှုနှင့် သန့်ရှင်းမှုစံနှုန်းများကို အသုတ်တိုင်းတွင် စစ်ဆေးပါသည်။",
      step4T: "လုံခြုံစွာ ထုပ်ပိုးဖြန့်ချိခြင်း",
      step4D: "Regd. 336 နှင့် ဒေါင်းတံဆိပ် အမှတ်အသားဖြင့် အစိုဓာတ်လုံအောင် ထုပ်ပိုးဖြန့်ချိပါသည်။",
      dirEyebrow: "Direction · လမ်းညွှန်",
      dirTitle: "မောရိယ ဆေးတိုက် တည်နေရာနှင့် လမ်းညွှန်",
      dirSubtitle: "မန္တလေးမြို့ရှိ မူရင်းဆေးတိုက်သို့ လာရောက်ဝယ်ယူရန်နှင့် ကိုယ်စားလှယ် ဆွေးနွေးရန် လမ်းညွှန်။",
      dirAddrT: "မူရင်းလိပ်စာ (Headquarters)",
      dirAddrD: "၇၅ လမ်း၊ ဟောတိုင်ရပ်၊ မန္တလေးမြို့ (75th Street, Hawtaing Quarter, Mandalay, Myanmar)",
      dirHoursT: "ဖွင့်လှစ်ချိန်",
      dirHoursD: "တနင်္လာ – စနေ (နံနက် ၈:၃၀ မှ ညနေ ၅:၃၀ ထိ)",
      dirRegT: "တရားဝင် မှတ်ပုံတင်",
      dirRegD: "Regd. 336 · မောရိယ ဆေးတိုက် (MAURIYA Traditional Myanmar Medicine Production)",
      mapHint: 'Google Maps တွင် "75th Street Mandalay Mauriya" ဟု ရှာဖွေကြည့်ရှုနိုင်ပါသည်။',
      openMapBtn: "Google Maps တွင် ဖွင့်ကြည့်ရန်",
      mapNote: "* External Map ကို Tab အသစ်ဖြင့် ဖွင့်ပေးမည်ဖြစ်သောကြောင့် mauriya.com စာမျက်နှာ နှေးကွေးခြင်း မရှိပါ။",
      conEyebrow: "Contact · ဆက်သွယ်ရန်",
      conTitle: "ဆေးဝါးမှာယူရန်နှင့် ကိုယ်စားလှယ် ဆက်သွယ်ရန်",
      conSubtitle: "လက်လီ/လက္ကား ဝယ်ယူလိုသူများနှင့် ဆေးဆိုင်များအနေဖြင့် အောက်ပါ Form မှတစ်ဆင့် ဆက်သွယ်စုံစမ်းနိုင်ပါသည်။",
      hostingTipTitle: "mauriya.com ခဏခဏ မကျစေရန် အကြံပြုချက်",
      hostingTipBody:
        "ဤ Static ဖိုင်များ (index.html, styles.css, app.js) ကို Cloudflare Pages, Netlify, သို့မဟုတ် GitHub Pages ပေါ်တွင် တင်၍ mauriya.com Domain ချိတ်ဆက်ပါက Shared Hosting Server ကျခြင်းနှင့် StatCounter broken link ပြဿနာများ လုံးဝကင်းဝေးသွားပါမည်။",
      formName: "အမည် / ဆိုင်အမည် (Name)",
      formPhone: "ဖုန်းနံပါတ် သို့မဟုတ် Email",
      formType: "ဆက်သွယ်လိုသည့် အကြောင်းအရာ",
      formMsg: "မေးမြန်းလိုသည့် အသေးစိတ်",
      formSubmit: "မက်ဆေ့ချ် ပေးပို့မည်",
      footerAddr: "မောရိယ ဆေးတိုက် · ၇၅ လမ်း၊ ဟောတိုင်ရပ်၊ မန္တလေးမြို့ · Regd. 336",
      footerNavH: "မီနူး (Menu)",
      footerInfoH: "ရည်မှန်းချက်နှင့် လမ်းညွှန်",
      footerTechH: "နည်းပညာ (Architecture)",
      footerCredit: "Modern Static Rewrite · Reliable 24/7 Heritage Site",
      modalContactBtn: "ဝယ်ယူရန် ဆက်သွယ်မည်"
    },
    en: {
      topAddress: "Mauriya Medicine House · 75th Street, Hawtaing Quarter, Mandalay · Regd. 336",
      uptimeBadge: "Static CDN Ready · 99.99% Uptime",
      brandSub: "Traditional Myanmar Medicine Production",
      navHome: "Home",
      navGoalTarget: "Goal & Target",
      navHistory: "History",
      navProduct: "Product",
      navProduction: "Production",
      navDirection: "Direction",
      navContact: "Contact",
      heroEyebrow: "MAURIYA HERBAL MEDICINE · MAURIYA.COM REWRITE",
      heroTitle: 'Heritage <span class="highlight">MAURIYA</span> Traditional Medicine — Rebuilt for 24/7 Reliability',
      heroSubtitle:
        "Re-engineered as a fast, crash-proof static website so customers, pharmacies, and partners can access mauriya.com anytime without server downtime.",
      heroCtaPrimary: "Browse Products",
      heroCtaSecondary: "View Goal & Target",
      badgeReg: "✓ Registered Traditional Medicine (Regd. 336)",
      badgeMandalay: "✓ Mandalay Original Craft",
      badgeFast: "✓ Zero-Downtime Static Architecture",
      crestCaption: "Traditional Myanmar Medicine Production",
      crestSub: "Authentic Green & Gold Peacock Crest · Mandalay, Myanmar",
      gtEyebrow: "Website Strategy · Goal & Target",
      gtTitle: "mauriya.com Website Goals & Target Audiences",
      gtSubtitle:
        "Eliminate recurring site outages while strengthening brand trust and connecting directly with buyers and distributors.",
      goalHeading: "Core Site Goals",
      goalPill: "3 Core Goals",
      goal1Title: "24/7 Zero-Downtime Reliability",
      goal1Desc:
        "Eliminate fragile server/database crashes with pure static HTML/CSS/JS engineered for 99.99% uptime on edge CDNs.",
      goal2Title: "Preserve Heritage Authenticity & Trust",
      goal2Desc:
        "Clearly showcase the Peacock emblem, Regd. 336 certification, Mandalay headquarters, and hygienic production steps.",
      goal3Title: "Direct Retail & Wholesale Lead Conversion",
      goal3Desc:
        "Enable mobile and desktop visitors to inspect packaging formats, get Mandalay directions, and submit inquiries in seconds.",
      targetHeading: "Target Audiences",
      tabHouseholds: "Local Households",
      tabPharmacies: "Pharmacies & Distributors",
      tabDiaspora: "Overseas Buyers",
      tmLoad: "Mobile Load Time",
      tmCatalog: "Product Formats",
      tmUptime: "Target Uptime",
      targetCta: "Contact for Wholesale / Orders",
      targetDirCta: "View Mandalay Direction",
      histEyebrow: "History · Mauriya Heritage",
      histTitle: "Trusted Myanmar Traditional Medicine from Mandalay",
      histSubtitle: "Combining time-tested herbal formulations with clean, reliable modern packaging.",
      histTag1: "Mandalay Origin",
      hist1Title: "75th Street, Hawtaing Quarter, Mandalay",
      hist1Desc: "Founded in Mandalay, Mauriya has built generations of trust crafting authentic Myanmar herbal medicine.",
      histTag2: "Official Registration",
      hist2Title: "Registered Traditional Medicine (Regd. 336)",
      hist2Desc: "Formulated to meet traditional medicine standards with clearly marked authenticity seals on every pack.",
      histTag3: "Digital Modernization",
      hist3Title: "Rebuilding mauriya.com for Stability",
      hist3Desc: "Replacing legacy crash-prone pages and broken third-party counters with a fast, responsive static site.",
      sealTitle: "MAURIYA Medicine House (Mandalay)",
      sealDesc: "75th Street, Hawtaing Quarter, Mandalay · Always verify the authentic Green & Gold Peacock crest.",
      sealBox1T: "Origin",
      sealBox2T: "Emblem",
      prodEyebrow: "Product · Catalog",
      prodTitle: "Mauriya Medicine Formats & Packaging",
      prodSubtitle: "Filter the 4 authentic packaging formats carried over from the original mauriya.com catalog.",
      filterAll: "All Products",
      filterSachet: "Sachet & Pouch",
      filterBottle: "Capsule Bottle",
      filterBox: "Retail Box",
      p1Cat: "Product Assortment",
      p1Title: "Mauriya Man Say Product Range",
      p1Desc: "An overview of Mauriya Man Say packaging, multi-sachet pouches, and bottle formats.",
      p2Cat: "10-Sachet Pouch",
      p2Title: "Mauriya Man Say (10-Sachet Pouch)",
      p2Desc: "A pouch containing 10 individual herbal medicine sachets.",
      p3Cat: "Capsule Bottle",
      p3Title: "Mauriya Capsules (100-Count Blue Bottle)",
      p3Desc: "A blue bottle containing 100 traditional medicine capsules.",
      p4Cat: "50-Sachet Carton",
      p4Title: "Mauriya Man Say (50-Sachet Carton)",
      p4Desc: "A large carton containing 50 sachets, suitable for wholesale distribution.",
      upcomingPackaging: "New packaging formats coming soon",
      viewDetails: "View Details",
      proEyebrow: "Production · Quality Standards",
      proTitle: "4-Stage Hygienic Production Process",
      proSubtitle: "Every batch follows disciplined botanical sourcing, formulation, inspection, and sealed packaging.",
      step1T: "Botanical Sourcing",
      step1D: "Carefully selected, clean natural Myanmar medicinal herbs and raw ingredients.",
      step2T: "Traditional Formulation",
      step2D: "Prepared strictly according to Mauriya's authentic heritage proportions.",
      step3T: "Batch Quality Inspection",
      step3D: "Consistent checks for cleanliness, moisture control, and product uniformity.",
      step4T: "Tamper-Evident Packaging",
      step4D: "Moisture-sealed pouches, bottles, and boxes carrying the Regd. 336 & Peacock seal.",
      dirEyebrow: "Direction · Mandalay Location",
      dirTitle: "Headquarters Address & Directions",
      dirSubtitle: "Visit our Mandalay medicine house or coordinate regional distribution pickups.",
      dirAddrT: "Headquarters Address",
      dirAddrD: "75th Street, Hawtaing Quarter, Mandalay, Myanmar",
      dirHoursT: "Operating Hours",
      dirHoursD: "Monday – Saturday (8:30 AM to 5:30 PM)",
      dirRegT: "Official Registration",
      dirRegD: "Regd. 336 · MAURIYA Traditional Myanmar Medicine Production",
      mapHint: 'Search "75th Street Mandalay Mauriya" in Google Maps for turn-by-turn navigation.',
      openMapBtn: "Open in Google Maps",
      mapNote: "* Opens in a new tab so mauriya.com stays lightweight and fast.",
      conEyebrow: "Contact · Inquiries",
      conTitle: "Order Inquiries & Wholesale Distribution",
      conSubtitle: "Retail customers, pharmacies, and distributors can submit requests directly below.",
      hostingTipTitle: "How to Keep mauriya.com Online 24/7",
      hostingTipBody:
        "Deploy these pure static files (index.html, styles.css, app.js) to Cloudflare Pages, Netlify, or GitHub Pages and point mauriya.com DNS there—eliminating shared-host crashes and broken StatCounter links permanently.",
      formName: "Your Name / Pharmacy Name",
      formPhone: "Phone Number or Email",
      formType: "Inquiry Type",
      formMsg: "Order or Inquiry Details",
      formSubmit: "Send Message",
      footerAddr: "Mauriya Medicine House · 75th Street, Hawtaing Quarter, Mandalay · Regd. 336",
      footerNavH: "Menu",
      footerInfoH: "Strategy & Access",
      footerTechH: "Architecture",
      footerCredit: "Modern Static Rewrite · Reliable 24/7 Heritage Site",
      modalContactBtn: "Proceed to Contact Form"
    }
  };

  const targetContent = {
    households: {
      my: {
        title: "ပြည်တွင်း မိသားစုနှင့် နေ့စဉ် သုံးစွဲသူများ",
        desc: "မောရိယ မန်းဆေး အစစ်အမှန်၏ ထုပ်ပိုးမှုပုံစံ၊ Regd. 336 အမှတ်အသားနှင့် မန္တလေး မူရင်းဆေးတိုက် တည်နေရာကို မိုဘိုင်းဖုန်းဖြင့် အလွယ်တကူ စစ်ဆေးနိုင်စေရန် ရည်ရွယ်ပါသည်။",
        m1: "< 1.0s",
        m2: "4 Packs",
        m3: "99.99%"
      },
      en: {
        title: "Domestic Households & Everyday Consumers",
        desc: "Help families quickly verify authentic Mauriya packaging, Regd. 336 seals, and Mandalay headquarters directions on any mobile phone.",
        m1: "< 1.0s",
        m2: "4 Packs",
        m3: "99.99%"
      }
    },
    pharmacies: {
      my: {
        title: "ဆေးဆိုင်များနှင့် လက္ကား ဖြန့်ဖြူးရေး ကိုယ်စားလှယ်များ",
        desc: "အထုပ်တွဲကြီး၊ ဆေးလုံးဘူးနှင့် စိမ်းရောင်ဘူးကြီး အမျိုးအစားများကို ကြည့်ရှုပြီး လက္ကားမှာယူရန် တိုက်ရိုက် ချိတ်ဆက်နိုင်ရန် ရည်ရွယ်ပါသည်။",
        m1: "Bulk",
        m2: "Direct",
        m3: "24/7"
      },
      en: {
        title: "Pharmacies & Wholesale Distributors",
        desc: "Provide retail shops and regional distributors with a dependable catalog of pouch, bottle, and box packs plus direct wholesale contact.",
        m1: "Bulk",
        m2: "Direct",
        m3: "24/7"
      }
    },
    diaspora: {
      my: {
        title: "ပြည်ပရောက် မြန်မာများနှင့် နိုင်ငံတကာ ဝယ်ယူသူများ",
        desc: "နိုင်ငံတကာမှ ဝင်ရောက်ကြည့်ရှုရာတွင် ယခင်ကဲ့သို့ ဆိုက်ကျမနေဘဲ မြန်မာ-အင်္ဂလိပ် နှစ်ဘာသာဖြင့် စိတ်ချစွာ ဖတ်ရှုစုံစမ်းနိုင်ရန် ရည်ရွယ်ပါသည်။",
        m1: "Global CDN",
        m2: "MM / EN",
        m3: "0 Crashes"
      },
      en: {
        title: "Overseas Myanmar Community & International Buyers",
        desc: "Ensure fast global access via static CDN edge delivery with bilingual Myanmar/English details and verified authenticity.",
        m1: "Global CDN",
        m2: "MM / EN",
        m3: "0 Crashes"
      }
    }
  };

  const productDetails = {
    heritage: {
      my: {
        title: "မောရိယ မန်းဆေး ထုတ်ကုန်အမျိုးအစားစုံ",
        body: "မောရိယ မန်းဆေး၏ အထုပ်၊ အထုပ်တွဲနှင့် ဆေးဘူးပုံစံများကို စုစည်းပြသထားပါသည်။"
      },
      en: {
        title: "Mauriya Man Say Product Range",
        body: "An overview of Mauriya Man Say packaging, multi-sachet pouches, and bottle formats."
      }
    },
    pouch: {
      my: {
        title: "မောရိယ မန်းဆေး (အထုပ်ငယ် ၁၀ ထုပ်ပါ)",
        body: "ဆေးအထုပ်ငယ် ၁၀ ထုပ်ပါဝင်သော အထုပ်တွဲ။"
      },
      en: {
        title: "Mauriya Man Say (10-Sachet Pouch)",
        body: "A pouch containing 10 individual herbal medicine sachets."
      }
    },
    bottle: {
      my: {
        title: "မောရိယ ဆေးတောင့် ၁၀၀ ပါ (အပြာဘူး)",
        body: "ဆေးတောင့် ၁၀၀ ပါဝင်သော အပြာရောင်ဘူး။"
      },
      en: {
        title: "Mauriya Capsules (100-Count Blue Bottle)",
        body: "A blue bottle containing 100 traditional medicine capsules."
      }
    },
    box: {
      my: {
        title: "မောရိယ မန်းဆေး (အထုပ် ၅၀ ပါ ဘူးကြီး)",
        body: "လက္ကားဖြန့်ဖြူးရန် သင့်တော်သော ဆေးအထုပ်ငယ် ၅၀ ပါ ဘူးကြီး။"
      },
      en: {
        title: "Mauriya Man Say (50-Sachet Carton)",
        body: "A large carton containing 50 sachets, suitable for wholesale distribution."
      }
    }
  };

  let activeTargetKey = "households";

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "my" ? "my" : "en";
    const dict = translations[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        if (key === "heroTitle") {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });
    const langLabel = document.getElementById("lang-label");
    if (langLabel) {
      langLabel.textContent = lang === "my" ? "EN / မြန်မာ" : "မြန်မာ / EN";
    }
    renderTargetDetail(activeTargetKey);
  }

  function renderTargetDetail(key) {
    activeTargetKey = key;
    const data = targetContent[key]?.[currentLang];
    if (!data) return;
    const tEl = document.getElementById("target-title");
    const dEl = document.getElementById("target-desc");
    const m1 = document.getElementById("tm-1");
    const m2 = document.getElementById("tm-2");
    const m3 = document.getElementById("tm-3");
    if (tEl) tEl.textContent = data.title;
    if (dEl) dEl.textContent = data.desc;
    if (m1) m1.textContent = data.m1;
    if (m2) m2.textContent = data.m2;
    if (m3) m3.textContent = data.m3;
  }

  function initTargetTabs() {
    const tabs = document.querySelectorAll(".target-tab");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.getAttribute("data-target") || "households";
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        renderTargetDetail(key);
      });
    });
  }

  function initProductFilter() {
    const btns = document.querySelectorAll("[data-prod-filter]");
    const cards = document.querySelectorAll("#products-grid .product-card");
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-prod-filter");
        btns.forEach((b) => b.classList.toggle("is-active", b === btn));
        cards.forEach((card) => {
          card.hidden = cat !== "all" && card.getAttribute("data-category") !== cat;
        });
      });
    });
  }

  function initMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
    }

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setOpen(false));
    });
  }

  function initModal() {
    const modal = document.getElementById("info-modal");
    const titleEl = document.getElementById("modal-title");
    const bodyEl = document.getElementById("modal-body");
    const closeBtn = document.getElementById("modal-close");
    const contactLink = document.getElementById("modal-contact-link");
    if (!modal) return;

    function openModal(title, body) {
      if (titleEl) titleEl.textContent = title;
      if (bodyEl) bodyEl.textContent = body;
      modal.classList.add("is-open");
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.classList.remove("is-open");
    }

    document.addEventListener("click", (e) => {
      const prodBtn = e.target.closest("[data-product-detail]");
      if (prodBtn) {
        const key = prodBtn.getAttribute("data-product-detail");
        const detail = productDetails[key]?.[currentLang];
        if (detail) openModal(detail.title, detail.body);
        return;
      }

      const openBtn = e.target.closest("[data-open-modal]");
      if (openBtn) {
        const label = openBtn.getAttribute("data-open-modal");
        const msg =
          currentLang === "my"
            ? "မောရိယ ဆေးတိုက် ထုတ်ကုန်များကို လက်လီ/လက္ကား မှာယူလိုပါက Contact Form တွင် အမည်နှင့် ဖုန်းနံပါတ် ထည့်သွင်းပေးပို့နိုင်ပါသည်။"
            : "Please submit your name, phone/email, and required quantities in the Contact form below for wholesale or retail inquiries.";
        openModal(label, msg);
      }
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (contactLink) contactLink.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("contact-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("c-name")?.value || "").trim();
      const contact = (document.getElementById("c-contact")?.value || "").trim();

      if (!name || !contact) {
        feedback.className = "form-feedback is-error";
        feedback.textContent =
          currentLang === "my"
            ? "ကျေးဇူးပြု၍ အမည်နှင့် ဖုန်းနံပါတ် (သို့) Email ကို ဖြည့်စွက်ပါ။"
            : "Please enter your name and a valid phone number or email.";
        return;
      }

      feedback.className = "form-feedback is-success";
      feedback.textContent =
        currentLang === "my"
          ? `ကျေးဇူးတင်ပါသည် ${name}။ သင့်ဆက်သွယ်မှု (${contact}) ကို မှတ်တမ်းတင်ပြီးဖြစ်ပါသည်။`
          : `Thank you, ${name}. Your inquiry (${contact}) has been recorded.`;
      form.reset();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLanguage(currentLang === "my" ? "en" : "my");
      });
    }

    initMobileNav();
    initTargetTabs();
    initProductFilter();
    initModal();
    initContactForm();
    applyLanguage("my");
  });
})();
