const routeForm = document.querySelector("#route-form");
const trainInput = document.querySelector("#train-input");
const rl1Select = document.querySelector("#rl1-select");
const rl2Select = document.querySelector("#rl2-select");
const generateButton = document.querySelector("#generate-button");
const formStatus = document.querySelector("#form-status");

const languageNames = {
  en: "ENGLISH",
  as: "ASSAMESE",
  bn: "BENGALI",
  brx: "BODO",
  doi: "DOGRI",
  gu: "GUJARATI",
  hi: "HINDI",
  kn: "KANNADA",
  ks: "KASHMIRI",
  kok: "KONKANI",
  mai: "MAITHILI",
  ml: "MALAYALAM",
  mni: "MANIPURI",
  mr: "MARATHI",
  ne: "NEPALI",
  or: "ODIA",
  pa: "PUNJABI",
  sa: "SANSKRIT",
  sat: "SANTALI",
  sd: "SINDHI",
  ta: "TAMIL",
  te: "TELUGU",
  ur: "URDU",
};

const localizedStatusLabels = {
  en: { speed: "TRAIN SPEED", curr_time: "CURRENT TIME", next_stn: "NEXT STATION", next_dist: "DISTANCE", eta: "ESTIMATED ARRIVAL TIME" },
  as: { speed: "ৰেলৰ গতি", curr_time: "বৰ্তমান সময়", next_stn: "পৰৱৰ্তী ষ্টেচন", next_dist: "দূৰত্ব", eta: "আনুমানিক আগমনৰ সময়" },
  bn: { speed: "ট্রেনের গতি", curr_time: "বর্তমান সময়", next_stn: "পরবর্তী স্টেশন", next_dist: "দূরত্ব", eta: "আনুমানিক আগমনের সময়" },
  brx: { speed: "ट्रेननि गति", curr_time: "दानि सम", next_stn: "उनाव स्टेशन", next_dist: "दुरत्व", eta: "आगमननि अंदाजि सम" },
  doi: { speed: "रेल दी गति", curr_time: "मौजूदा समां", next_stn: "अगला स्टेशन", next_dist: "दूरी", eta: "आगमन दा अनुमानत समां" },
  gu: { speed: "ટ્રેનની ગતિ", curr_time: "વર્તમાન સમય", next_stn: "આગળનું સ્ટેશન", next_dist: "અંતર", eta: "અંદાજિત આગમન સમય" },
  hi: { speed: "ट्रेन की गति", curr_time: "वर्तमान समय", next_stn: "अगला स्टेशन", next_dist: "दूरी", eta: "आगमन का अनुमानित समय" },
  kn: { speed: "ರೈಲಿನ ವೇಗ", curr_time: "ಪ್ರಸ್ತುತ ಸಮಯ", next_stn: "ಮುಂದಿನ ನಿಲ್ದಾಣ", next_dist: "ದೂರ", eta: "ಅಂದಾಜು ಆಗಮನ ಸಮಯ" },
  ks: { speed: "ٹرٛینُک رفتار", curr_time: "موجودہ وقت", next_stn: "اَگلی اسٹیشن", next_dist: "فاصلہ", eta: "متوقع آمدن وقت" },
  kok: { speed: "रेल्वेचो वेग", curr_time: "आतां वेळ", next_stn: "फुडली स्थानक", next_dist: "अंतर", eta: "येवपाचो अंदाजित वेळ" },
  mai: { speed: "रेल गति", curr_time: "वर्तमान समय", next_stn: "अगिला स्टेशन", next_dist: "दूरी", eta: "अनुमानित आगमन समय" },
  ml: { speed: "ട്രെയിൻ വേഗത", curr_time: "നിലവിലെ സമയം", next_stn: "അടുത്ത സ്റ്റേഷൻ", next_dist: "ദൂരം", eta: "ഏകദേശ എത്തിച്ചേരൽ സമയം" },
  mni: { speed: "ট্রেনগী চৎনবগী মতম", curr_time: "হৌজিক্কী মতম", next_stn: "মথংগী স্টেশন", next_dist: "অপাম্বা", eta: "লাকপগী অচৌবা মতম" },
  mr: { speed: "रेल्वेचा वेग", curr_time: "सध्याची वेळ", next_stn: "पुढील स्थानक", next_dist: "अंतर", eta: "अंदाजे आगमन वेळ" },
  ne: { speed: "रेलको गति", curr_time: "वर्तमान समय", next_stn: "अर्को स्टेशन", next_dist: "दूरी", eta: "अनुमानित आगमन समय" },
  or: { speed: "ଟ୍ରେନର ବେଗ", curr_time: "ବର୍ତ୍ତମାନ ସମୟ", next_stn: "ପରବର୍ତ୍ତୀ ଷ୍ଟେସନ", next_dist: "ଦୂରତା", eta: "ଆନୁମାନିକ ଆଗମନ ସମୟ" },
  pa: { speed: "ਰੇਲਗੱਡੀ ਦੀ ਰਫ਼ਤਾਰ", curr_time: "ਮੌਜੂਦਾ ਸਮਾਂ", next_stn: "ਅਗਲਾ ਸਟੇਸ਼ਨ", next_dist: "ਦੂਰੀ", eta: "ਅਨੁਮਾਨਿਤ ਪਹੁੰਚਣ ਦਾ ਸਮਾਂ" },
  sa: { speed: "रेलयानस्य वेगः", curr_time: "वर्तमानः समयः", next_stn: "अग्रिमं स्थानकम्", next_dist: "दूरी", eta: "आगमनस्य अनुमानितः समयः" },
  sat: { speed: "ᱴᱨᱮᱱ ᱨᱮᱜᱟ", curr_time: "ᱱᱤᱛᱚᱜ ᱚᱠᱛ", next_stn: "ᱤᱱᱟᱹᱜ ᱥᱴᱮᱥᱚᱱ", next_dist: "ᱫᱷᱟᱹᱨᱛᱤ", eta: "ᱟᱹᱜᱩ ᱚᱠᱛ ᱟᱱᱩᱢᱟᱱ" },
  sd: { speed: "ريل جي رفتار", curr_time: "موجوده وقت", next_stn: "اڳيون اسٽيشن", next_dist: "فاصلو", eta: "آمد جو اندازي وارو وقت" },
  ta: { speed: "ரயில் வேகம்", curr_time: "தற்போதைய நேரம்", next_stn: "அடுத்த நிலையம்", next_dist: "தூரம்", eta: "மதிப்பிடப்பட்ட வருகை நேரம்" },
  te: { speed: "రైలు వేగం", curr_time: "ప్రస్తుత సమయం", next_stn: "తదుపరి స్టేషన్", next_dist: "దూరం", eta: "అంచనా రాక సమయం" },
  ur: { speed: "ٹرین کی رفتار", curr_time: "موجودہ وقت", next_stn: "اگلا اسٹیشن", next_dist: "فاصلہ", eta: "متوقع آمد کا وقت" },
};

const localizedContent = {
  en: {
    digits: ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"],
    route: (from, to) => `FROM ${from} TO ${to}`,
    welcomeTrain: "WELCOME TO TRAIN NO. {number} {name}",
    welcomeRoute: "THIS TRAIN IS FROM {from} TO {to}",
    welcomeWish: "Indian Railways wishes you a happy and comfortable journey",
  },
  as: {
    digits: ["শূন্য", "এক", "দুই", "তিনি", "চাৰি", "পাঁচ", "ছয়", "সাত", "আঠ", "ন"],
    route: (from, to) => `${from}ৰ পৰা ${to}লৈ`,
    welcomeTrain: "ট্ৰেইন নম্বৰ {number} {name}লৈ স্বাগতম",
    welcomeRoute: "এই ট্ৰেইনখন {from}ৰ পৰা {to}লৈ যায়",
    welcomeWish: "ভাৰতীয় ৰে'লৱেই আপোনাৰ সুখদ আৰু আৰামদায়ক যাত্ৰা কামনা কৰে",
  },
  bn: {
    digits: ["শূন্য", "এক", "দুই", "তিন", "চার", "পাঁচ", "ছয়", "সাত", "আট", "নয়"],
    route: (from, to) => `${from} থেকে ${to} পর্যন্ত`,
    welcomeTrain: "ট্রেন নম্বর {number} {name}-এ আপনাকে স্বাগতম",
    welcomeRoute: "এই ট্রেনটি {from} থেকে {to} পর্যন্ত যায়",
    welcomeWish: "ভারতীয় রেল আপনাকে আনন্দময় ও আরামদায়ক যাত্রার শুভেচ্ছা জানায়",
  },
  brx: {
    digits: ["शून्य", "से", "नुइ", "थाम", "ब्रै", "बा", "दो", "सि", "दाइन", "गु"],
    route: (from, to) => `${from} निफ्राय ${to} सिम`,
    welcomeTrain: "ट्रेन नम्बर {number} {name} आवथियाव बरायबाय",
    welcomeRoute: "बे ट्रेनआ {from} निफ्राय {to} सिमथिं थाङो",
    welcomeWish: "भारतीय रेलआ नोंथांनि गोजोन आरो आरामारि जर्निनि सुभकामना होयो",
  },
  doi: {
    digits: ["शून्य", "इक्क", "दो", "त्रै", "चार", "पंज", "छे", "सत्त", "अट्ठ", "नौ"],
    route: (from, to) => `${from} थमां ${to} तगर`,
    welcomeTrain: "ट्रेन नंबर {number} {name} च तुंदा सुआगत ऐ",
    welcomeRoute: "एह् ट्रेन {from} थमां {to} तगर जंदी ऐ",
    welcomeWish: "भारतीय रेल तुंदी सुखद ते आरामदायक यात्रा दी कामना करदी ऐ",
  },
  gu: {
    digits: ["શૂન્ય", "એક", "બે", "ત્રણ", "ચાર", "પાંચ", "છ", "સાત", "આઠ", "નવ"],
    route: (from, to) => `${from} થી ${to} સુધી`,
    welcomeTrain: "ટ્રેન નંબર {number} {name} માં આપનું સ્વાગત છે",
    welcomeRoute: "આ ટ્રેન {from} થી {to} સુધી જાય છે",
    welcomeWish: "ભારતીય રેલવે તમારી સુખદ અને આરામદાયક મુસાફરીની શુભેચ્છા આપે છે",
  },
  hi: {
    digits: ["शून्य", "एक", "दो", "तीन", "चार", "पाँच", "छह", "सात", "आठ", "नौ"],
    route: (from, to) => `${from} से ${to} तक`,
    welcomeTrain: "गाड़ी संख्या {number} {name} में आपका स्वागत है",
    welcomeRoute: "यह गाड़ी {from} से {to} तक जाएगी",
    welcomeWish: "भारतीय रेल आपकी सुखद एवं मंगलमय यात्रा की कामना करती है",
  },
  kn: {
    digits: ["ಸೊನ್ನೆ", "ಒಂದು", "ಎರಡು", "ಮೂರು", "ನಾಲ್ಕು", "ಐದು", "ಆರು", "ಏಳು", "ಎಂಟು", "ಒಂಬತ್ತು"],
    route: (from, to) => `${from} ನಿಂದ ${to} ವರೆಗೆ`,
    welcomeTrain: "ರೈಲು ಸಂಖ್ಯೆ {number} {name} ಗೆ ಸ್ವಾಗತ",
    welcomeRoute: "ಈ ರೈಲು {from} ನಿಂದ {to} ವರೆಗೆ ಹೋಗುತ್ತದೆ",
    welcomeWish: "ಭಾರತೀಯ ರೈಲ್ವೆಯು ನಿಮ್ಮ ಸುಖಕರ ಮತ್ತು ಆರಾಮದಾಯಕ ಪ್ರಯಾಣವನ್ನು ಹಾರೈಸುತ್ತದೆ",
  },
  ks: {
    digits: ["صفر", "أکھ", "ژٕ", "ترٛےٚ", "ژور", "پانژھ", "شےٚ", "ساتھ", "آٹھ", "نو"],
    route: (from, to) => `${from} پٮ۪ٹھ ${to} تام`,
    welcomeTrain: "ٹرٛین نمبر {number} {name} منز تُہٕندۍ استقبال",
    welcomeRoute: "یہ ٹرٛین {from} پٮ۪ٹھ {to} تام گژھان چھِ",
    welcomeWish: "ہِندوستانی ریل تُہٕندِ آرام دہٕ سفرٕچ تمنا کران چھِ",
  },
  kok: {
    digits: ["शून्य", "एक", "दोन", "तीन", "चार", "पाच", "स", "सात", "आठ", "नव"],
    route: (from, to) => `${from} सावन ${to} मेरेन`,
    welcomeTrain: "रेल्वे क्रमांक {number} {name} त तुमचें स्वागत",
    welcomeRoute: "ही रेल्वे {from} सावन {to} मेरेन वता",
    welcomeWish: "भारतीय रेल तुमच्या सुखद आनी आरामदायी प्रवासाची सदिच्छा करता",
  },
  mai: {
    digits: ["शून्य", "एक", "दू", "तीन", "चारि", "पाँच", "छह", "सात", "आठ", "नओ"],
    route: (from, to) => `${from} सँ ${to} तक`,
    welcomeTrain: "ट्रेन संख्या {number} {name} में अहाँक स्वागत अछि",
    welcomeRoute: "ई ट्रेन {from} सँ {to} तक जाइत अछि",
    welcomeWish: "भारतीय रेल अहाँक सुखद आ आरामदायक यात्राक मंगलकामना करैत अछि",
  },
  ml: {
    digits: ["പൂജ്യം", "ഒന്ന്", "രണ്ട്", "മൂന്ന്", "നാല്", "അഞ്ച്", "ആറ്", "ഏഴ്", "എട്ട്", "ഒമ്പത്"],
    route: (from, to) => `${from} മുതൽ ${to} വരെ`,
    welcomeTrain: "ട്രെയിൻ നമ്പർ {number} {name} ലേക്ക് സ്വാഗതം",
    welcomeRoute: "ഈ ട്രെയിൻ {from} മുതൽ {to} വരെ പോകുന്നു",
    welcomeWish: "ഇന്ത്യൻ റെയിൽവേ നിങ്ങൾക്ക് സന്തോഷകരവും സുഖകരവുമായ യാത്ര ആശംസിക്കുന്നു",
  },
  mni: {
    digits: ["শূন্য", "অমা", "মঙা", "অহুম", "মরি", "মঙা", "তরুক", "তারেত", "নিপান", "মাপান"],
    route: (from, to) => `${from} দগী ${to} ফাও`,
    welcomeTrain: "ট্রেন নম্বর {number} {name} দা তরাম্না স্বাগতম",
    welcomeRoute: "মসিগী ট্রেন অসি {from} দগী {to} ফাও চৎলি",
    welcomeWish: "ইণ্ডিয়ান রেলওয়েনা নঙবু ফজবা অমসু আরামদায়ক লম্বী অমা পামজৈ",
  },
  mr: {
    digits: ["शून्य", "एक", "दोन", "तीन", "चार", "पाच", "सहा", "सात", "आठ", "नऊ"],
    route: (from, to) => `${from} पासून ${to} पर्यंत`,
    welcomeTrain: "गाडी क्रमांक {number} {name} मध्ये आपले स्वागत आहे",
    welcomeRoute: "ही गाडी {from} पासून {to} पर्यंत जाते",
    welcomeWish: "भारतीय रेल्वे आपल्या सुखद आणि आरामदायी प्रवासासाठी शुभेच्छा देते",
  },
  ne: {
    digits: ["शून्य", "एक", "दुई", "तीन", "चार", "पाँच", "छ", "सात", "आठ", "नौ"],
    route: (from, to) => `${from} देखि ${to} सम्म`,
    welcomeTrain: "ट्रेन नम्बर {number} {name} मा स्वागत छ",
    welcomeRoute: "यो ट्रेन {from} देखि {to} सम्म जान्छ",
    welcomeWish: "भारतीय रेलले तपाईंको सुखद र आरामदायी यात्राको कामना गर्दछ",
  },
  or: {
    digits: ["ଶୂନ୍ୟ", "ଏକ", "ଦୁଇ", "ତିନି", "ଚାରି", "ପାଞ୍ଚ", "ଛଅ", "ସାତ", "ଆଠ", "ନଅ"],
    route: (from, to) => `${from} ଠାରୁ ${to} ପର୍ଯ୍ୟନ୍ତ`,
    welcomeTrain: "ଟ୍ରେନ ନମ୍ବର {number} {name} କୁ ସ୍ୱାଗତ",
    welcomeRoute: "ଏହି ଟ୍ରେନ {from} ଠାରୁ {to} ପର୍ଯ୍ୟନ୍ତ ଯାଏ",
    welcomeWish: "ଭାରତୀୟ ରେଳ ଆପଣଙ୍କ ସୁଖଦ ଓ ଆରାମଦାୟକ ଯାତ୍ରା କାମନା କରେ",
  },
  pa: {
    digits: ["ਸਿਫ਼ਰ", "ਇੱਕ", "ਦੋ", "ਤਿੰਨ", "ਚਾਰ", "ਪੰਜ", "ਛੇ", "ਸੱਤ", "ਅੱਠ", "ਨੌਂ"],
    route: (from, to) => `${from} ਤੋਂ ${to} ਤੱਕ`,
    welcomeTrain: "ਰੇਲਗੱਡੀ ਨੰਬਰ {number} {name} ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ",
    welcomeRoute: "ਇਹ ਰੇਲਗੱਡੀ {from} ਤੋਂ {to} ਤੱਕ ਜਾਂਦੀ ਹੈ",
    welcomeWish: "ਭਾਰਤੀ ਰੇਲਵੇ ਤੁਹਾਡੇ ਸੁਖਦ ਅਤੇ ਆਰਾਮਦਾਇਕ ਸਫ਼ਰ ਦੀ ਕਾਮਨਾ ਕਰਦਾ ਹੈ",
  },
  sa: {
    digits: ["शून्यम्", "एकम्", "द्वे", "त्रीणि", "चत्वारि", "पञ्च", "षट्", "सप्त", "अष्ट", "नव"],
    route: (from, to) => `${from} तः ${to} पर्यन्तम्`,
    welcomeTrain: "रेलयानसंख्या {number} {name} मध्ये स्वागतम्",
    welcomeRoute: "एतत् रेलयानं {from} तः {to} पर्यन्तं गच्छति",
    welcomeWish: "भारतीयरेलः भवतः सुखदं सुखकरं च यात्रां कामयते",
  },
  sat: {
    digits: ["ᱥᱩᱱᱩᱢ", "ᱢᱤᱫ", "ᱵᱟᱨ", "ᱯᱮ", "ᱯᱩᱱ", "ᱢᱚᱬᱮ", "ᱛᱩᱨᱩᱭ", "ᱮᱭᱟᱭ", "ᱤᱨᱟᱹᱞ", "ᱟᱨᱮ"],
    route: (from, to) => `${from} ᱠᱷᱚᱱ ${to} ᱦᱟᱹᱵᱤᱪ`,
    welcomeTrain: "ᱴᱨᱮᱱ ᱱᱚᱢᱵᱚᱨ {number} {name} ᱨᱮ ᱥᱟᱹᱜᱩᱱ",
    welcomeRoute: "ᱱᱚᱶᱟ ᱴᱨᱮᱱ {from} ᱠᱷᱚᱱ {to} ᱦᱟᱹᱵᱤᱪ ᱥᱮᱱᱚᱜᱼᱟ",
    welcomeWish: "ᱵᱷᱟᱨᱚᱛᱤᱭᱟ ᱨᱮᱞ ᱟᱯᱮᱭᱟᱜ ᱟᱹᱱᱟᱹᱫ ᱥᱟᱹᱜᱩᱱ ᱥᱮᱱ ᱠᱟᱛᱷᱟ ᱠᱟᱱᱟ",
  },
  sd: {
    digits: ["صفر", "هڪ", "ٻه", "ٽي", "چار", "پنج", "ڇهه", "ست", "اٺ", "نو"],
    route: (from, to) => `${from} کان ${to} تائين`,
    welcomeTrain: "ٽرين نمبر {number} {name} ۾ ڀليڪار",
    welcomeRoute: "هيءَ ٽرين {from} کان {to} تائين وڃي ٿي",
    welcomeWish: "انڊين ريلوي توهان جي خوشگوار ۽ آرامده سفر جي خواهش ڪري ٿي",
  },
  ta: {
    digits: ["பூஜ்ஜியம்", "ஒன்று", "இரண்டு", "மூன்று", "நான்கு", "ஐந்து", "ஆறு", "ஏழு", "எட்டு", "ஒன்பது"],
    route: (from, to) => `${from} முதல் ${to} வரை`,
    welcomeTrain: "ரயில் எண் {number} {name} க்கு வரவேற்கிறோம்",
    welcomeRoute: "இந்த ரயில் {from} முதல் {to} வரை செல்கிறது",
    welcomeWish: "இந்திய ரயில்வே உங்கள் இனிய மற்றும் வசதியான பயணத்தை வாழ்த்துகிறது",
  },
  te: {
    digits: ["సున్నా", "ఒకటి", "రెండు", "మూడు", "నాలుగు", "ఐదు", "ఆరు", "ఏడు", "ఎనిమిది", "తొమ్మిది"],
    route: (from, to) => `${from} నుండి ${to} వరకు`,
    welcomeTrain: "రైలు నంబర్ {number} {name} కు స్వాగతం",
    welcomeRoute: "ఈ రైలు {from} నుండి {to} వరకు వెళ్తుంది",
    welcomeWish: "భారతీయ రైల్వే మీ సుఖకరమైన మరియు సౌకర్యవంతమైన ప్రయాణాన్ని కోరుకుంటుంది",
  },
  ur: {
    digits: ["صفر", "ایک", "دو", "تین", "چار", "پانچ", "چھ", "سات", "آٹھ", "نو"],
    route: (from, to) => `${from} سے ${to} تک`,
    welcomeTrain: "ٹرین نمبر {number} {name} میں خوش آمدید",
    welcomeRoute: "یہ ٹرین {from} سے {to} تک جاتی ہے",
    welcomeWish: "انڈین ریلوے آپ کے خوشگوار اور آرام دہ سفر کی خواہش کرتا ہے",
  },
};

function showStatus(message, kind = "") {
  formStatus.textContent = message;
  formStatus.dataset.kind = kind;
}

function apiErrorMessage(payload, status) {
  return payload?.error?.message || payload?.message || `Request failed (${status}).`;
}

async function requestJson(url, signal) {
  const response = await fetch(url, { signal });
  const payload = await response.json();
  if (!response.ok || payload.success === false) {
    throw new Error(apiErrorMessage(payload, response.status));
  }
  return payload;
}

function localizedStopFor(stop, index, localizedStops) {
  if (stop.station?.code) {
    const matchByCode = localizedStops.find((candidate) => candidate.station?.code === stop.station.code);
    if (matchByCode) return matchByCode;
  }
  if (Number.isInteger(stop.sequence)) {
    const matchBySequence = localizedStops.find((candidate) => candidate.sequence === stop.sequence);
    if (matchBySequence) return matchBySequence;
  }
  return localizedStops[index];
}

function localizedNumber(number, language) {
  const content = localizedContent[language];
  if (!content || number === null || number === undefined) return String(number ?? "");
  const value = String(number);
  if (!/^\d+$/.test(value)) return value;
  return [...value].map((digit) => content.digits[Number(digit)]).join(" ");
}

function formatLocalizedMessage(template, values) {
  return template.replace(/\{(number|name|from|to)\}/g, (_, key) => values[key]);
}

function uppercaseStringValues(value, rl1 = "", rl2 = "", key = "") {
  const isHindiField = key === "hi" || key.endsWith("_hi") ||
    (key.endsWith("_rl1") && rl1 === "hi") ||
    (key.endsWith("_rl2") && rl2 === "hi");
  if (typeof value === "string") return isHindiField ? value : value.toUpperCase();
  if (Array.isArray(value)) return value.map((item) => uppercaseStringValues(item, rl1, rl2));
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([nestedKey, nestedValue]) => [
        nestedKey,
        uppercaseStringValues(nestedValue, rl1, rl2, nestedKey),
      ]),
    );
  }
  return value;
}

function selectViaStops(stops, random = Math.random) {
  const candidates = stops.slice(1, -1).map((stop, index) => ({ stop, index: index + 1 }));
  const count = Math.min(3, candidates.length);
  for (let index = 0; index < count; index += 1) {
    const remaining = candidates.length - index;
    const selected = index + Math.min(remaining - 1, Math.floor(random() * remaining));
    [candidates[index], candidates[selected]] = [candidates[selected], candidates[index]];
  }
  return candidates.slice(0, count).sort((left, right) => left.index - right.index);
}

function localizedStationName(stop, index, data) {
  const localizedStops = data.route.filter((candidate) => candidate.isHalt !== false);
  const localizedStop = localizedStopFor(stop, index, localizedStops);
  return localizedStop?.station?.name || localizedStop?.station?.code ||
    stop.station?.name || stop.station?.code || "";
}

function populateLanguageFields(templateStop, stop, index, data, englishData, suffix, language, viaStops) {
  const localizedStop = localizedStationName(stop, index, data);
  const content = localizedContent[language];
  if (!content) throw new Error(`No localized export text is configured for ${language}.`);
  const sourceName = data.train.source?.name || data.train.source?.code ||
    englishData.train.source?.name || englishData.train.source?.code ||
    data.route.find((candidate) => candidate.isHalt !== false)?.station?.name ||
    englishData.route.find((candidate) => candidate.isHalt !== false)?.station?.name || "";
  const destinationName = data.train.destination?.name || data.train.destination?.code ||
    englishData.train.destination?.name || englishData.train.destination?.code ||
    [...data.route].reverse().find((candidate) => candidate.isHalt !== false)?.station?.name ||
    [...englishData.route].reverse().find((candidate) => candidate.isHalt !== false)?.station?.name || "";
  const trainNumber = data.train.number ?? englishData.train.number;
  const trainName = data.train.name || englishData.train.name || "";
  const viaNames = viaStops
    .map(({ stop: viaStop, index: viaIndex }) => localizedStationName(viaStop, viaIndex, data))
    .filter(Boolean);

  if (trainNumber !== null && trainNumber !== undefined) {
    templateStop[`tr_no_${suffix}`] = suffix === "en" || suffix === "hi"
      ? String(trainNumber)
      : localizedNumber(trainNumber, language);
  }
  if (trainName) templateStop[`tr_nm_${suffix}`] = trainName;
  if (sourceName && destinationName) {
    templateStop[`tr_route_${suffix}`] = content.route(sourceName, destinationName);
  }
  templateStop[`tr_via_${suffix}`] = viaNames.join(", ");
  if (localizedStop) templateStop[`st_name_${suffix}`] = localizedStop;

  if (suffix === "rl1" || suffix === "rl2") {
    templateStop[suffix] = languageNames[language];
    const statusLabels = localizedStatusLabels[language];
    if (!statusLabels) throw new Error(`No status labels are configured for ${language}.`);
    for (const [field, label] of Object.entries(statusLabels)) {
      templateStop[`ss_${field}_${suffix}`] = label;
    }
  }

  const messageNumber = suffix === "en" || suffix === "hi"
    ? String(trainNumber ?? "")
    : localizedNumber(trainNumber, language);
  templateStop[`w_msg1_${suffix}`] = formatLocalizedMessage(content.welcomeTrain, {
    number: messageNumber,
    name: trainName,
    from: sourceName,
    to: destinationName,
  });
  templateStop[`w_msg2_${suffix}`] = formatLocalizedMessage(content.welcomeRoute, {
    number: messageNumber,
    name: trainName,
    from: sourceName,
    to: destinationName,
  });
  templateStop[`w_msg3_${suffix}`] = content.welcomeWish;
}

function buildTemplate(template, englishData, hindiData, rl1Data, rl2Data, rl1, rl2, random = Math.random) {
  if (!Array.isArray(template?.routeData?.st_list) || template.routeData.st_list.length === 0) {
    throw new Error("The route JSON template has an unexpected format.");
  }

  const stops = englishData.route.filter((stop) => stop.isHalt !== false);
  if (stops.length === 0) throw new Error("No halting stations were returned for this train.");

  const exported = JSON.parse(JSON.stringify(template));
  const originalStops = exported.routeData.st_list;
  exported.routeData.st_list = stops.map((_, index) =>
    JSON.parse(JSON.stringify(originalStops[index] || originalStops[originalStops.length - 1])),
  );
  const viaStops = selectViaStops(stops, random);

  stops.forEach((stop, index) => {
    const templateStop = exported.routeData.st_list[index];
    populateLanguageFields(templateStop, stop, index, englishData, englishData, "en", "en", viaStops);
    populateLanguageFields(templateStop, stop, index, rl1Data, englishData, "rl1", rl1, viaStops);
    populateLanguageFields(templateStop, stop, index, rl2Data, englishData, "rl2", rl2, viaStops);
    populateLanguageFields(templateStop, stop, index, hindiData, englishData, "hi", "hi", viaStops);

    templateStop.st_no = index + 1;
    if (stop.station?.code) templateStop.st_code = stop.station.code;
    if (Number.isFinite(stop.station?.lat)) templateStop.gps_lat = stop.station.lat;
    if (Number.isFinite(stop.station?.lng)) templateStop.gps_lon = stop.station.lng;
    if (stop.distance !== null && stop.distance !== undefined && Number.isFinite(Number(stop.distance))) {
      templateStop.dist_km = Math.round(Number(stop.distance));
    }

    for (const [time, hourKey, minuteKey] of [
      [stop.arrival, "time_arr_hh", "time_arr_mm"],
      [stop.departure, "time_dep_hh", "time_dep_mm"],
    ]) {
      const match = typeof time === "string" ? time.match(/^(\d{1,2}):(\d{2})/) : null;
      if (match) {
        templateStop[hourKey] = Number(match[1]);
        templateStop[minuteKey] = Number(match[2]);
      } else if (time === null || time === undefined || time === "") {
        templateStop[hourKey] = 0;
        templateStop[minuteKey] = 0;
      }
    }

  });

  return exported;
}

function downloadJson(data, trainNumber) {
  const blob = new Blob([`${JSON.stringify(data, null, 2)}\n`], { type: "application/json" });
  const downloadUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const date = new Date().toISOString().slice(0, 10);
  link.href = downloadUrl;
  link.download = `train-${trainNumber.replace(/[^a-zA-Z0-9_-]/g, "-")}-route-${date}.json`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
}

routeForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  showStatus("");

  const trainNumber = trainInput.value.trim();
  if (!trainNumber || trainNumber.length > 20 || !/^[0-9A-Za-z\s_/-]+$/.test(trainNumber)) {
    showStatus("Enter a valid train number to continue.", "error");
    trainInput.focus();
    return;
  }

  const rl1 = rl1Select.value;
  const rl2 = rl2Select.value;
  const controller = new AbortController();
  generateButton.disabled = true;
  generateButton.classList.add("is-loading");
  generateButton.querySelector("span").textContent = "Generating route…";
  showStatus("Fetching train schedule and regional language data…");

  try {
    const encodedNumber = encodeURIComponent(trainNumber);
    const fetchTrain = (language) =>
      requestJson(`/api/trains/${encodedNumber}?lang=${encodeURIComponent(language)}`, controller.signal);
    const languages = [...new Set(["en", "hi", rl1, rl2])];
    const [localizedResults, template] = await Promise.all([
      Promise.all(languages.map(fetchTrain)),
      requestJson("/route-template.json", controller.signal),
    ]);
    const trainDataByLanguage = Object.fromEntries(
      languages.map((language, index) => [language, localizedResults[index].data]),
    );
    if (!languages.every((language) => {
      const data = trainDataByLanguage[language];
      return data?.train && Array.isArray(data.route);
    })) {
      throw new Error("RailRadar returned a train schedule in an unexpected format.");
    }

    const englishData = trainDataByLanguage.en;
    const exported = uppercaseStringValues(buildTemplate(
      template,
      englishData,
      trainDataByLanguage.hi,
      trainDataByLanguage[rl1],
      trainDataByLanguage[rl2],
      rl1,
      rl2,
    ), rl1, rl2);
    downloadJson(exported, englishData.train.number || trainNumber);
    showStatus(`Route JSON generated for train ${englishData.train.number || trainNumber}.`, "success");
  } catch (error) {
    showStatus(error.message || "Could not generate the route JSON. Please try again.", "error");
  } finally {
    generateButton.disabled = false;
    generateButton.classList.remove("is-loading");
    generateButton.querySelector("span").textContent = "Generate JSON";
  }
});
