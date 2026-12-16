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

const welcomeMessages = {
  en: "Welcome to Indian Railways.",
  as: "ভাৰতীয় ৰে'লৱেই সকলো যাত্ৰীক আদৰণি জনায়।",
  bn: "ভারতীয় রেল সকল যাত্রীকে স্বাগত জানায়।",
  brx: "भारतनि रेलआ गासै यात्रिखौ बरायो।",
  doi: "भारतीय रेल साढ़े सब्भनें यात्रियें दा स्वागत करदी ऐ।",
  gu: "ભારતીય રેલવે તમામ મુસાફરોનું સ્વાગત કરે છે.",
  hi: "भारतीय रेलवे सभी यात्रियों का स्वागत करता है।",
  kn: "ಭಾರತೀಯ ರೈಲ್ವೆಯು ಎಲ್ಲಾ ಪ್ರಯಾಣಿಕರನ್ನು ಸ್ವಾಗತಿಸುತ್ತದೆ.",
  ks: "ہندوستانی ریل چھِ تمام مسافَرَن ہُنٛد اِستِقبال کَران۔",
  kok: "भारतीय रेल सगळ्या प्रवाशांचें स्वागत करता.",
  mai: "भारतीय रेल सभ यात्रिकक स्वागत करैत अछि।",
  ml: "ഇന്ത്യൻ റെയിൽവേ എല്ലാ യാത്രക്കാരെയും സ്വാഗതം ചെയ്യുന്നു.",
  mni: "ভারতকী রেলনা পাসেঞ্জর পুম্নমকপু তরাম্না খুরুমজরি।",
  mr: "भारतीय रेल्वे सर्व प्रवाशांचे स्वागत करते.",
  ne: "भारतीय रेलले सबै यात्रुहरूलाई स्वागत गर्दछ।",
  or: "ଭାରତୀୟ ରେଳ ସମସ୍ତ ଯାତ୍ରୀଙ୍କୁ ସ୍ୱାଗତ କରେ।",
  pa: "ਭਾਰਤੀ ਰੇਲਵੇ ਸਾਰੇ ਯਾਤਰੀਆਂ ਦਾ ਸਵਾਗਤ ਕਰਦੀ ਹੈ।",
  sa: "भारतीयरेलः सर्वान् यात्रिकान् स्वागतम् करोति।",
  sat: "ᱥᱟᱱᱛᱟᱲ ᱨᱮᱞ ᱡᱚᱛᱚ ᱡᱟᱹᱛᱨᱤ ᱠᱚ ᱥᱟᱹᱜᱟᱹᱢ ᱠᱟᱛᱮᱭᱟ।",
  sd: "ڀارتي ريلوي سڀني مسافرن کي ڀليڪار ڪري ٿي۔",
  ta: "இந்திய ரயில்வே அனைத்து பயணிகளையும் வரவேற்கிறது.",
  te: "భారతీయ రైల్వే ప్రయాణికులందరికీ స్వాగతం పలుకుతోంది.",
  ur: "بھارتی ریلوے تمام مسافروں کو خوش آمدید کہتی ہے۔",
};

const regionalBoardText = {
  en: {
    thanks: "Thanks for travelling with Indian Railways",
    alightFirst: "Please permit the alighting passengers to get down first",
    alightCarefully: "Please alight carefully",
    speed: "Train speed",
    currentTime: "Current time",
    nextStation: "Next station",
    distance: "Distance",
    eta: "Estimated arrival time",
  },
  as: {
    thanks: "ভাৰতীয় ৰে'লৱেৰ সৈতে যাত্ৰা কৰাৰ বাবে ধন্যবাদ।",
    alightFirst: "অনুগ্ৰহ কৰি নামিবলগীয়া যাত্ৰীসকলক প্ৰথমে নামিবলৈ দিয়ক।",
    alightCarefully: "অনুগ্ৰহ কৰি সাৱধানে নামিব।",
    speed: "ৰেলৰ গতি",
    currentTime: "বৰ্তমান সময়",
    nextStation: "পৰৱৰ্তী ষ্টেচন",
    distance: "দূৰত্ব",
    eta: "আনুমানিক আগমনৰ সময়",
  },
  bn: {
    thanks: "ভারতীয় রেলের সঙ্গে ভ্রমণের জন্য ধন্যবাদ।",
    alightFirst: "অনুগ্রহ করে নামতে থাকা যাত্রীদের আগে নামতে দিন।",
    alightCarefully: "অনুগ্রহ করে সাবধানে নামুন।",
    speed: "ট্রেনের গতি",
    currentTime: "বর্তমান সময়",
    nextStation: "পরবর্তী স্টেশন",
    distance: "দূরত্ব",
    eta: "আনুমানিক আগমনের সময়",
  },
  brx: {
    thanks: "भारतनि रेलजों जाथाइ खालामनायनि थाखाय साबायखर।",
    alightFirst: "ओंखारनाय यात्रिखौ गिबियाव ओंखारनो हो।",
    alightCarefully: "अननानै जेरै-जेरै ओंखार।",
    speed: "ट्रेननि खारथि",
    currentTime: "दानि सम",
    nextStation: "उननि स्टेशन",
    distance: "जोंखा",
    eta: "अनुमानित आवगों सम",
  },
  doi: {
    thanks: "भारतीय रेल च यात्रा करने आस्तै धन्यवाद।",
    alightFirst: "कृपा करियै उतरने आह्ले यात्रियें गी पैह्लें उतरने देओ।",
    alightCarefully: "कृपा करियै सावधानी कन्नै उतरो।",
    speed: "रेल दी रफ्तार",
    currentTime: "मजूदा समां",
    nextStation: "अगला स्टेशन",
    distance: "दूरी",
    eta: "आगमन दा अनुमानित समां",
  },
  gu: {
    thanks: "ભારતીય રેલવે સાથે મુસાફરી કરવા બદલ આભાર.",
    alightFirst: "કૃપા કરીને ઉતરતા મુસાફરોને પહેલાં ઉતરવા દો.",
    alightCarefully: "કૃપા કરીને સાવધાનીથી ઊતરો.",
    speed: "ટ્રેનની ગતિ",
    currentTime: "વર્તમાન સમય",
    nextStation: "આગળનું સ્ટેશન",
    distance: "અંતર",
    eta: "આગમનનો અંદાજિત સમય",
  },
  hi: {
    thanks: "भारतीय रेल के साथ यात्रा करने के लिए धन्यवाद।",
    alightFirst: "कृपया उतरने वाले यात्रियों को पहले उतरने दें।",
    alightCarefully: "कृपया सावधानी से उतरें।",
    speed: "ट्रेन की गति",
    currentTime: "वर्तमान समय",
    nextStation: "अगला स्टेशन",
    distance: "दूरी",
    eta: "आगमन का अनुमानित समय",
  },
  kn: {
    thanks: "ಭಾರತೀಯ ರೈಲ್ವೆಯೊಂದಿಗೆ ಪ್ರಯಾಣಿಸಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು.",
    alightFirst: "ದಯವಿಟ್ಟು ಇಳಿಯುವ ಪ್ರಯಾಣಿಕರಿಗೆ ಮೊದಲು ಇಳಿಯಲು ಅವಕಾಶ ಮಾಡಿಕೊಡಿ.",
    alightCarefully: "ದಯವಿಟ್ಟು ಎಚ್ಚರಿಕೆಯಿಂದ ಇಳಿಯಿರಿ.",
    speed: "ರೈಲಿನ ವೇಗ",
    currentTime: "ಪ್ರಸ್ತುತ ಸಮಯ",
    nextStation: "ಮುಂದಿನ ನಿಲ್ದಾಣ",
    distance: "ದೂರ",
    eta: "ಅಂದಾಜು ಆಗಮನ ಸಮಯ",
  },
  ks: {
    thanks: "ہندوستانی ریلہِ سۭتۍ سفر کرنہٕ خٲطرٕ شکریہ۔",
    alightFirst: "مہربٲنی کٔرتھ اترن وٲلؠ مسافرن پہلے اترن دِیو۔",
    alightCarefully: "مہربٲنی کٔرتھ احتیاط سۭتۍ اتریو۔",
    speed: "ریلُک رفتار",
    currentTime: "موجودہ وقت",
    nextStation: "اگلہٕ اسٹیشن",
    distance: "فاصلہٕ",
    eta: "آمدُک اندازٕ وقت",
  },
  kok: {
    thanks: "भारतीय रेल्वे वांगडा प्रवास केल्ल्या खातीर देव बरें करूं.",
    alightFirst: "उतरपी प्रवाश्यांक पयलीं उतरपाक दिवचें.",
    alightCarefully: "कृपा करून जपून उतरा.",
    speed: "रेल्वेचो वेग",
    currentTime: "सद्याचो वेळ",
    nextStation: "फुडले स्टेशन",
    distance: "अंतर",
    eta: "येवपाचो अंदाजित वेळ",
  },
  mai: {
    thanks: "भारतीय रेलक संग यात्रा करबाक लेल धन्यवाद।",
    alightFirst: "कृपया उतरैबला यात्रिसभकेँ पहिने उतरै दिअ।",
    alightCarefully: "कृपया सावधानीसँ उतरू।",
    speed: "ट्रेनक गति",
    currentTime: "वर्तमान समय",
    nextStation: "अगिला स्टेशन",
    distance: "दूरी",
    eta: "आगमनक अनुमानित समय",
  },
  ml: {
    thanks: "ഇന്ത്യൻ റെയിൽവേയിൽ യാത്ര ചെയ്തതിന് നന്ദി.",
    alightFirst: "ഇറങ്ങുന്ന യാത്രക്കാരെ ആദ്യം ഇറങ്ങാൻ അനുവദിക്കുക.",
    alightCarefully: "ദയവായി ശ്രദ്ധയോടെ ഇറങ്ങുക.",
    speed: "ട്രെയിനിന്റെ വേഗത",
    currentTime: "നിലവിലെ സമയം",
    nextStation: "അടുത്ത സ്റ്റേഷൻ",
    distance: "ദൂരം",
    eta: "പ്രതീക്ഷിക്കുന്ന എത്തിച്ചേരൽ സമയം",
  },
  mni: {
    thanks: "ভারতকী রেলগা লম্বী চৎলুবা থমোইদা থাগৎচরি।",
    alightFirst: "খুরুমজরকপা পাসেঞ্জরশিংবু অহানবদা থокহনবিয়ু।",
    alightCarefully: "চেকশিননা থোকউ।",
    speed: "ট্রেনগী চৎপগী চাং",
    currentTime: "হৌজিক্কী মতম",
    nextStation: "মথংগী স্টেশন",
    distance: "অপাকপা",
    eta: "থুংগদা মতমগী অচৌবা",
  },
  mr: {
    thanks: "भारतीय रेल्वेसोबत प्रवास केल्याबद्दल धन्यवाद.",
    alightFirst: "कृपया उतरणाऱ्या प्रवाशांना आधी उतरू द्या.",
    alightCarefully: "कृपया सावधपणे उतरा.",
    speed: "गाडीचा वेग",
    currentTime: "सध्याची वेळ",
    nextStation: "पुढील स्थानक",
    distance: "अंतर",
    eta: "आगमनाची अंदाजित वेळ",
  },
  ne: {
    thanks: "भारतीय रेलवेसँग यात्रा गर्नुभएकोमा धन्यवाद।",
    alightFirst: "कृपया ओर्लने यात्रुहरूलाई पहिले ओर्लन दिनुहोस्।",
    alightCarefully: "कृपया सावधानीपूर्वक ओर्लनुहोस्।",
    speed: "रेलको गति",
    currentTime: "हालको समय",
    nextStation: "अर्को स्टेशन",
    distance: "दूरी",
    eta: "आगमनको अनुमानित समय",
  },
  or: {
    thanks: "ଭାରତୀୟ ରେଳ ସହିତ ଯାତ୍ରା କରିଥିବାରୁ ଧନ୍ୟବାଦ।",
    alightFirst: "ଦୟାକରି ଓହ୍ଲାଉଥିବା ଯାତ୍ରୀଙ୍କୁ ପ୍ରଥମେ ଓହ୍ଲାଇବାକୁ ଦିଅନ୍ତୁ।",
    alightCarefully: "ଦୟାକରି ସାବଧାନତାର ସହ ଓହ୍ଲାନ୍ତୁ।",
    speed: "ଟ୍ରେନର ଗତି",
    currentTime: "ବର୍ତ୍ତମାନ ସମୟ",
    nextStation: "ପରବର୍ତ୍ତୀ ଷ୍ଟେସନ",
    distance: "ଦୂରତା",
    eta: "ଆଗମନର ଆନୁମାନିକ ସମୟ",
  },
  pa: {
    thanks: "ਭਾਰਤੀ ਰੇਲਵੇ ਨਾਲ ਯਾਤਰਾ ਕਰਨ ਲਈ ਧੰਨਵਾਦ।",
    alightFirst: "ਕਿਰਪਾ ਕਰਕੇ ਉਤਰਨ ਵਾਲੇ ਯਾਤਰੀਆਂ ਨੂੰ ਪਹਿਲਾਂ ਉਤਰਨ ਦਿਓ।",
    alightCarefully: "ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਨਾਲ ਉਤਰੋ।",
    speed: "ਰੇਲਗੱਡੀ ਦੀ ਰਫ਼ਤਾਰ",
    currentTime: "ਮੌਜੂਦਾ ਸਮਾਂ",
    nextStation: "ਅਗਲਾ ਸਟੇਸ਼ਨ",
    distance: "ਦੂਰੀ",
    eta: "ਪਹੁੰਚਣ ਦਾ ਅਨੁਮਾਨਿਤ ਸਮਾਂ",
  },
  sa: {
    thanks: "भारतीयरेलया सह यात्रार्थं धन्यवादाः।",
    alightFirst: "अवरोहिणः यात्रिणः प्रथमम् अवरोहन्तु इति अनुमन्यताम्।",
    alightCarefully: "कृपया सावधानतया अवरोहतु।",
    speed: "रेलयानस्य वेगः",
    currentTime: "वर्तमानसमयः",
    nextStation: "अग्रिमं स्थानकम्",
    distance: "दूरत्वम्",
    eta: "आगमनस्य अनुमानितः समयः",
  },
  sat: {
    thanks: "ᱥᱟᱱᱛᱟᱲ ᱨᱮᱞ ᱥᱟᱶ ᱡᱟᱹᱛᱨᱟ ᱞᱮᱠᱷᱟ ᱥᱟᱹᱜᱟᱹᱢ।",
    alightFirst: "ᱟᱹᱛᱩᱨᱚᱜ ᱠᱚ ᱟᱹᱛᱩᱨ ᱠᱚᱣᱟᱜ ᱞᱟᱦᱟᱨᱮ ᱚᱰᱚᱠ ᱞᱟᱹᱜᱤᱫ ᱮᱢᱟᱠᱚ।",
    alightCarefully: "ᱫᱟᱹᱭᱟᱠᱟᱛᱮ ᱥᱟᱵᱫᱷᱟᱱ ᱛᱮ ᱚᱰᱚᱠ ᱢᱮ।",
    speed: "ᱨᱮᱞᱟᱜ ᱵᱮᱜᱚᱨ",
    currentTime: "ᱱᱤᱛᱚᱜ ᱚᱠᱛᱚ",
    nextStation: "ᱤᱱᱟᱹᱜ ᱥᱴᱮᱥᱚᱱ",
    distance: "ᱥᱟᱢᱟᱝ",
    eta: "ᱟᱹᱜᱩ ᱚᱠᱛᱚ ᱟᱱᱩᱢᱟᱱ",
  },
  sd: {
    thanks: "ڀارتي ريلوي سان سفر ڪرڻ لاءِ مهرباني۔",
    alightFirst: "مهرباني ڪري لهندڙ مسافرن کي پهرين لهڻ ڏيو۔",
    alightCarefully: "مهرباني ڪري احتياط سان لهي وڃو۔",
    speed: "ريل جي رفتار",
    currentTime: "موجوده وقت",
    nextStation: "اڳيون اسٽيشن",
    distance: "فاصلو",
    eta: "پهچڻ جو اندازي وارو وقت",
  },
  ta: {
    thanks: "இந்திய ரயில்வேயில் பயணம் செய்ததற்கு நன்றி.",
    alightFirst: "இறங்கும் பயணிகளை முதலில் இறங்க அனுமதிக்கவும்.",
    alightCarefully: "தயவுசெய்து கவனமாக இறங்கவும்.",
    speed: "ரயில் வேகம்",
    currentTime: "தற்போதைய நேரம்",
    nextStation: "அடுத்த நிலையம்",
    distance: "தூரம்",
    eta: "மதிப்பிடப்பட்ட வருகை நேரம்",
  },
  te: {
    thanks: "భారతీయ రైల్వేతో ప్రయాణించినందుకు ధన్యవాదాలు.",
    alightFirst: "దిగే ప్రయాణికులను ముందుగా దిగడానికి అనుమతించండి.",
    alightCarefully: "దయచేసి జాగ్రత్తగా దిగండి.",
    speed: "రైలు వేగం",
    currentTime: "ప్రస్తుత సమయం",
    nextStation: "తదుపరి స్టేషన్",
    distance: "దూరం",
    eta: "అంచనా రాక సమయం",
  },
  ur: {
    thanks: "بھارتی ریلوے کے ساتھ سفر کرنے کا شکریہ۔",
    alightFirst: "براہ کرم اترنے والے مسافروں کو پہلے اترنے دیں۔",
    alightCarefully: "براہ کرم احتیاط سے اتریں۔",
    speed: "ٹرین کی رفتار",
    currentTime: "موجودہ وقت",
    nextStation: "اگلا اسٹیشن",
    distance: "فاصلہ",
    eta: "آمد کا تخمینی وقت",
  },
};

const regionalMessageTemplates = {
  en: {
    trainWelcome: "WELCOME TO TRAIN NO. {number} {name}",
    route: "THIS TRAIN IS FROM {source} TO {destination}",
    journey: "Indian Railways wishes you a happy and comfortable journey",
    digits: ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"],
  },
  as: {
    trainWelcome: "ৰেল নং {number} {name}লৈ স্বাগতম।",
    route: "এই ৰেলখন {source}ৰ পৰা {destination}লৈ যাব।",
    journey: "ভাৰতীয় ৰে'লৱেই আপোনালোকৰ সুখদায়ক আৰু আৰামদায়ক যাত্ৰা কামনা কৰে।",
    digits: ["শূন্য", "এক", "দুই", "তিনি", "চাৰি", "পাঁচ", "ছয়", "সাত", "আঠ", "ন"],
  },
  bn: {
    trainWelcome: "ট্রেন নম্বর {number} {name}-এ আপনাকে স্বাগত।",
    route: "এই ট্রেনটি {source} থেকে {destination} পর্যন্ত যাবে।",
    journey: "ভারতীয় রেল আপনাদের সুখকর ও আরামদায়ক যাত্রা কামনা করে।",
    digits: ["শূন্য", "এক", "দুই", "তিন", "চার", "পাঁচ", "ছয়", "সাত", "আট", "নয়"],
  },
  brx: {
    trainWelcome: "ट्रेन नं. {number} {name}आव बरायनाय।",
    route: "बे ट्रेनआ {source} निफ्राय {destination} सिम जायो।",
    journey: "भारतनि रेलआ नोंथांनि गोजोन आरो आरामारि जर्निखौ मोजां जायो।",
    digits: ["सिफुं", "से", "नुइ", "थाम", "ब्रै", "बा", "दो", "सो", "दै", "गु"],
  },
  doi: {
    trainWelcome: "ट्रेन नंबर {number} {name} च तुंदा सुआगत ऐ।",
    route: "एह् ट्रेन {source} थमां {destination} तगर जंदी ऐ।",
    journey: "भारतीय रेल तुंदी सुखद ते आरामदायक यात्रा दी कामना करदी ऐ।",
    digits: ["शून्य", "इक", "दो", "त्रै", "चार", "पंज", "छे", "सत्त", "अट्ठ", "नौ"],
  },
  gu: {
    trainWelcome: "ટ્રેન નંબર {number} {name}માં આપનું સ્વાગત છે.",
    route: "આ ટ્રેન {source}થી {destination} સુધી જશે.",
    journey: "ભારતીય રેલવે તમારી સુખદ અને આરામદાયક મુસાફરીની શુભેચ્છા પાઠવે છે.",
    digits: ["શૂન્ય", "એક", "બે", "ત્રણ", "ચાર", "પાંચ", "છ", "સાત", "આઠ", "નવ"],
  },
  hi: {
    trainWelcome: "ट्रेन नंबर {number} {name} में आपका स्वागत है।",
    route: "यह ट्रेन {source} से {destination} तक जाएगी।",
    journey: "भारतीय रेल आपकी सुखद और आरामदायक यात्रा की कामना करती है।",
    digits: ["शून्य", "एक", "दो", "तीन", "चार", "पाँच", "छह", "सात", "आठ", "नौ"],
  },
  kn: {
    trainWelcome: "ರೈಲು ಸಂಖ್ಯೆ {number} {name}ಗೆ ಸ್ವಾಗತ.",
    route: "ಈ ರೈಲು {source}ನಿಂದ {destination}ಗೆ ಹೋಗುತ್ತದೆ.",
    journey: "ಭಾರತೀಯ ರೈಲ್ವೆಯು ನಿಮಗೆ ಸಂತೋಷದಾಯಕ ಮತ್ತು ಆರಾಮದಾಯಕ ಪ್ರಯಾಣವನ್ನು ಹಾರೈಸುತ್ತದೆ.",
    digits: ["ಸೊನ್ನೆ", "ಒಂದು", "ಎರಡು", "ಮೂರು", "ನಾಲ್ಕು", "ಐದು", "ಆರು", "ಏಳು", "ಎಂಟು", "ಒಂಬತ್ತು"],
  },
  ks: {
    trainWelcome: "ٹرین نمبر {number} {name} منز توہیہِ چھِو واریاہ واریاہ مبارک۔",
    route: "یہِ ٹرین {source} پٮ۪ٹھ {destination} تام گژھِ۔",
    journey: "ہندوستانی ریل چھِ توہٕند سفر آرام دہٕ تہٕ خوشگوار آسُن دعا کران۔",
    digits: ["صفر", "أکھ", "زٕ", "ترٛےٚ", "ژور", "پانژھ", "شےٚ", "سَتھ", "اَٹھ", "نَو"],
  },
  kok: {
    trainWelcome: "रेल्वे क्रमांक {number} {name} हांत तुमचें स्वागत.",
    route: "ही रेल्वे {source} थावन {destination} मेरेन वततली.",
    journey: "भारतीय रेल तुमच्या सुखद आनी आरामदायी प्रवासाची कामना करता.",
    digits: ["शून्य", "एक", "दोन", "तीन", "चार", "पाच", "स", "सात", "आठ", "णव"],
  },
  mai: {
    trainWelcome: "ट्रेन नंबर {number} {name} मे अहाँक स्वागत अछि।",
    route: "ई ट्रेन {source} सँ {destination} धरि जाएत।",
    journey: "भारतीय रेल अहाँक सुखद आ आरामदायक यात्राक मंगलकामना करैत अछि।",
    digits: ["शून्य", "एक", "दू", "तीन", "चारि", "पाँच", "छह", "सात", "आठ", "नौ"],
  },
  ml: {
    trainWelcome: "ട്രെയിൻ നമ്പർ {number} {name} ലേക്ക് സ്വാഗതം.",
    route: "ഈ ട്രെയിൻ {source} മുതൽ {destination} വരെ പോകും.",
    journey: "സന്തോഷകരവും സുഖകരവുമായ യാത്ര ഇന്ത്യൻ റെയിൽവേ ആശംസിക്കുന്നു.",
    digits: ["പൂജ്യം", "ഒന്ന്", "രണ്ട്", "മൂന്ന്", "നാല്", "അഞ്ച്", "ആറ്", "ഏഴ്", "എട്ട്", "ഒമ്പത്"],
  },
  mni: {
    trainWelcome: "ট্রেন নম্বর {number} {name} দা তরাম্না খুরুমজরি।",
    route: "মসিগী ট্রেন অসি {source} দগী {destination} ফাওবা চৎলি।",
    journey: "ভারতকী রেলনা নখোয়গী ফজবা অমসুং ফবা লম্বী অমা পামজৈ।",
    digits: ["শূন্য", "অমা", "অনী", "অহুম", "মরি", "মঙা", "তরুক", "তরেত", "নিপান", "মাপাল"],
  },
  mr: {
    trainWelcome: "गाडी क्रमांक {number} {name} मध्ये आपले स्वागत आहे.",
    route: "ही गाडी {source} ते {destination} पर्यंत जाईल.",
    journey: "भारतीय रेल्वे आपल्या सुखकर आणि आरामदायी प्रवासासाठी शुभेच्छा देते.",
    digits: ["शून्य", "एक", "दोन", "तीन", "चार", "पाच", "सहा", "सात", "आठ", "नऊ"],
  },
  ne: {
    trainWelcome: "रेल नम्बर {number} {name} मा स्वागत छ।",
    route: "यो रेल {source} देखि {destination} सम्म जानेछ।",
    journey: "भारतीय रेलले तपाईंको सुखद र आरामदायी यात्राको कामना गर्दछ।",
    digits: ["शून्य", "एक", "दुई", "तीन", "चार", "पाँच", "छ", "सात", "आठ", "नौ"],
  },
  or: {
    trainWelcome: "ଟ୍ରେନ୍ ନମ୍ବର {number} {name}କୁ ସ୍ୱାଗତ।",
    route: "ଏହି ଟ୍ରେନ୍ {source}ରୁ {destination} ପର୍ଯ୍ୟନ୍ତ ଯିବ।",
    journey: "ଭାରତୀୟ ରେଳ ଆପଣଙ୍କ ସୁଖଦ ଓ ଆରାମଦାୟକ ଯାତ୍ରା କାମନା କରେ।",
    digits: ["ଶୂନ", "ଏକ", "ଦୁଇ", "ତିନି", "ଚାରି", "ପାଞ୍ଚ", "ଛଅ", "ସାତ", "ଆଠ", "ନଅ"],
  },
  pa: {
    trainWelcome: "ਟ੍ਰੇਨ ਨੰਬਰ {number} {name} ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ।",
    route: "ਇਹ ਟ੍ਰੇਨ {source} ਤੋਂ {destination} ਤੱਕ ਜਾਵੇਗੀ।",
    journey: "ਭਾਰਤੀ ਰੇਲਵੇ ਤੁਹਾਡੀ ਸੁਖਦ ਅਤੇ ਆਰਾਮਦਾਇਕ ਯਾਤਰਾ ਦੀ ਕਾਮਨਾ ਕਰਦੀ ਹੈ।",
    digits: ["ਸਿਫ਼ਰ", "ਇੱਕ", "ਦੋ", "ਤਿੰਨ", "ਚਾਰ", "ਪੰਜ", "ਛੇ", "ਸੱਤ", "ਅੱਠ", "ਨੌਂ"],
  },
  sa: {
    trainWelcome: "{number} सङ्ख्यकस्य {name} रेलयानस्य स्वागतम्।",
    route: "इदं रेलयानं {source} स्थानकात् {destination} स्थानकं यावत् गमिष्यति।",
    journey: "भारतीयरेलः भवतः सुखदां सुखकरां च यात्रां कामयते।",
    digits: ["शून्यम्", "एकम्", "द्वे", "त्रीणि", "चत्वारि", "पञ्च", "षट्", "सप्त", "अष्ट", "नव"],
  },
  sat: {
    trainWelcome: "ᱴᱨᱮᱱ ᱱᱚᱢᱵᱚᱨ {number} {name} ᱨᱮ ᱥᱟᱹᱜᱟᱹᱢ।",
    route: "ᱱᱚᱶᱟ ᱴᱨᱮᱱ {source} ᱠᱷᱚᱱ {destination} ᱫᱷᱟᱹᱵᱤᱡ ᱥᱮᱱᱚᱜᱼᱟ।",
    journey: "ᱥᱟᱱᱛᱟᱲ ᱨᱮᱞ ᱟᱯᱮᱭᱟᱜ ᱥᱩᱠᱦᱤ ᱟᱨ ᱟᱨᱟᱢ ᱡᱟᱹᱛᱨᱟ ᱠᱟᱛᱮᱭᱟ।",
    digits: ["ᱥᱩᱱᱭᱟᱹ", "ᱢᱤᱫ", "ᱵᱟᱨ", "ᱯᱮ", "ᱯᱩᱱ", "ᱢᱚᱬᱮ", "ᱛᱩᱨᱩᱭ", "ᱮᱭᱟᱭ", "ᱤᱨᱟᱹᱞ", "ᱜᱮᱞ"],
  },
  sd: {
    trainWelcome: "ٽرين نمبر {number} {name} ۾ ڀليڪار۔",
    route: "هيءَ ٽرين {source} کان {destination} تائين ويندي۔",
    journey: "ڀارتي ريلوي اوهان جي خوشگوار ۽ آرامده سفر جي دعا ڪري ٿي۔",
    digits: ["صفر", "هڪ", "ٻه", "ٽي", "چار", "پنج", "ڇهه", "ست", "اٺ", "نو"],
  },
  ta: {
    trainWelcome: "ரயில் எண் {number} {name}க்கு வரவேற்கிறோம்.",
    route: "இந்த ரயில் {source} முதல் {destination} வரை செல்லும்.",
    journey: "இந்திய ரயில்வே உங்கள் இனிய மற்றும் வசதியான பயணத்தை வாழ்த்துகிறது.",
    digits: ["பூஜ்ஜியம்", "ஒன்று", "இரண்டு", "மூன்று", "நான்கு", "ஐந்து", "ஆறு", "ஏழு", "எட்டு", "ஒன்பது"],
  },
  te: {
    trainWelcome: "రైలు నంబర్ {number} {name}కు స్వాగతం.",
    route: "ఈ రైలు {source} నుండి {destination} వరకు వెళ్తుంది.",
    journey: "భారతీయ రైల్వే మీ సుఖకరమైన మరియు సౌకర్యవంతమైన ప్రయాణాన్ని కోరుకుంటుంది.",
    digits: ["సున్నా", "ఒకటి", "రెండు", "మూడు", "నాలుగు", "ఐదు", "ఆరు", "ఏడు", "ఎనిమిది", "తొమ్మిది"],
  },
  ur: {
    trainWelcome: "ٹرین نمبر {number} {name} میں خوش آمدید۔",
    route: "یہ ٹرین {source} سے {destination} تک جائے گی۔",
    journey: "بھارتی ریلوے آپ کے خوشگوار اور آرام دہ سفر کی دعا کرتی ہے۔",
    digits: ["صفر", "ایک", "دو", "تین", "چار", "پانچ", "چھ", "سات", "آٹھ", "نو"],
  },
};

const regionalRouteFormats = {
  en: "FROM {source} TO {destination}",
  as: "{source} ৰ পৰা {destination}লৈ",
  bn: "{source} থেকে {destination} পর্যন্ত",
  brx: "{source} निफ्राय {destination} सिम",
  doi: "{source} थमां {destination} तगर",
  gu: "{source}થી {destination} સુધી",
  hi: "{source} से {destination} तक",
  kn: "{source}ನಿಂದ {destination}ಗೆ",
  ks: "{source} پٮ۪ٹھ {destination} تام",
  kok: "{source} थावन {destination} मेरेन",
  mai: "{source} सँ {destination} धरि",
  ml: "{source} മുതൽ {destination} വരെ",
  mni: "{source} দগী {destination} ফাওবা",
  mr: "{source} ते {destination} पर्यंत",
  ne: "{source} देखि {destination} सम्म",
  or: "{source}ରୁ {destination} ପର୍ଯ୍ୟନ୍ତ",
  pa: "{source} ਤੋਂ {destination} ਤੱਕ",
  sa: "{source} स्थानकात् {destination} स्थानकं यावत्",
  sat: "{source} ᱠᱷᱚᱱ {destination} ᱫᱷᱟᱹᱵᱤᱡ",
  sd: "{source} کان {destination} تائين",
  ta: "{source} முதல் {destination} வரை",
  te: "{source} నుండి {destination} వరకు",
  ur: "{source} سے {destination} تک",
};

const lastStationMessages = {
  en: "THIS IS THE LAST STATION OF THIS ROUTE. THIS TRAIN TERMINATES HERE.",
  as: "এইখন এই পথৰ শেষ ষ্টেচন। এই ৰে'লখন ইয়াৰ পৰা আৰু আগলৈ নাযায়।",
  bn: "এটিই এই রুটের শেষ স্টেশন। এই ট্রেনটি এর পরে আর যাবে না।",
  brx: "बे रूटनि जोबथा स्टेशन। बे ट्रेन बेनि उनाव आरो थांनाय नङा।",
  doi: "एह् इस रूट दा आखरी स्टेशन ऐ। एह् ट्रेन इत्थूं अग्गें नेईं जंदी।",
  gu: "આ આ રૂટનું છેલ્લું સ્ટેશન છે. આ ટ્રેન અહીંથી આગળ નહીં જાય.",
  hi: "यह इस route का अंतिम स्टेशन है। यह ट्रेन इससे आगे नहीं जाएगी।",
  kn: "ಇದು ಈ ಮಾರ್ಗದ ಕೊನೆಯ ನಿಲ್ದಾಣ. ಈ ರೈಲು ಇಲ್ಲಿಯೇ ಅಂತ್ಯಗೊಳ್ಳುತ್ತದೆ.",
  ks: "یہِ اِتھ رُوٹُک آخری اسٹیشن چھُ۔ یہِ ٹرین اَتھ پٮ۪ٹھ پَتہٕ نہٕ گژھِ۔",
  kok: "हें ह्या मार्गाचें निमणें स्टेशन. ही रेल्वे हाचे फुडें वचची ना.",
  mai: "ई एहि मार्गक अंतिम स्टेशन अछि। ई ट्रेन एकर बाद आगाँ नहि जाएत।",
  ml: "ഇതാണ് ഈ റൂട്ടിലെ അവസാന സ്റ്റേഷൻ. ഈ ട്രെയിൻ ഇതിനപ്പുറം പോകില്ല.",
  mni: "মসিগী রুট অসিগী অরোইবা স্টেশননি। মসিগী ট্রেন অসি মখা চৎলোইদে।",
  mr: "हे या मार्गावरील शेवटचे स्थानक आहे. ही गाडी यापुढे जाणार नाही.",
  ne: "यो यस मार्गको अन्तिम स्टेशन हो। यो रेल यहाँभन्दा अगाडि जाने छैन।",
  or: "ଏହା ଏହି ରୁଟ୍‌ର ଶେଷ ଷ୍ଟେସନ୍। ଏହି ଟ୍ରେନ୍ ଏହାଠାରୁ ଆଗକୁ ଯିବ ନାହିଁ।",
  pa: "ਇਹ ਇਸ ਰੂਟ ਦਾ ਆਖਰੀ ਸਟੇਸ਼ਨ ਹੈ। ਇਹ ਰੇਲਗੱਡੀ ਇਸ ਤੋਂ ਅੱਗੇ ਨਹੀਂ ਜਾਵੇਗੀ।",
  sa: "इदं मार्गस्य अन्तिमं स्थानकम् अस्ति। एतत् रेलयानम् इतः परं न गमिष्यति।",
  sat: "ᱱᱚᱶᱟ ᱨᱩᱴ ᱨᱮᱭᱟᱜ ᱢᱩᱪᱟᱹᱫ ᱥᱴᱮᱥᱚᱱ ᱠᱟᱱᱟ। ᱱᱚᱶᱟ ᱴᱨᱮᱱ ᱱᱚᱰᱮ ᱠᱷᱚᱱ ᱟᱨ ᱢᱟᱹᱦᱤᱫ ᱵᱟᱝ ᱥᱮᱱᱚᱜᱼᱟ।",
  sd: "هيءَ هن رستي جي آخري اسٽيشن آهي۔ هيءَ ٽرين ان کان اڳتي نه ويندي۔",
  ta: "இது இந்த வழித்தடத்தின் கடைசி நிலையம். இந்த ரயில் இதற்கு அப்பால் செல்லாது.",
  te: "ఇది ఈ మార్గంలోని చివరి స్టేషన్. ఈ రైలు దీని తర్వాత ముందుకు వెళ్లదు.",
  ur: "یہ اس روٹ کا آخری اسٹیشن ہے۔ یہ ٹرین اس سے آگے نہیں جائے گی۔",
};

function spellTrainNumber(value, language) {
  const digits = regionalMessageTemplates[language]?.digits;
  if (!digits) throw new Error("The selected language does not have train-number translations.");
  return String(value).split("").map((character) => {
    const digit = Number(character);
    return Number.isInteger(digit) && character >= "0" && character <= "9"
      ? digits[digit]
      : character;
  }).join(" ");
}

function formatRegionalMessage(language, key, values) {
  const template = regionalMessageTemplates[language]?.[key];
  if (!template) throw new Error("The selected language does not have message translations.");
  return template.replace(/\{(\w+)\}/g, (_, name) => values[name] || "");
}

function formatRegionalRoute(language, source, destination) {
  const template = regionalRouteFormats[language];
  if (!template) throw new Error("The selected language does not have route translations.");
  return template.replace(/\{(source|destination)\}/g, (_, field) => (
    field === "source" ? source : destination
  ));
}

function localizedRouteDetails(data, fallbackData, blankMissing = false) {
  const routeStops = data.route.filter((stop) => stop.isHalt !== false);
  const firstStop = routeStops[0]?.station;
  const lastStop = routeStops[routeStops.length - 1]?.station;
  const fallbackStops = fallbackData?.route?.filter((stop) => stop.isHalt !== false) || [];
  const fallbackFirstStop = fallbackStops[0]?.station;
  const fallbackLastStop = fallbackStops[fallbackStops.length - 1]?.station;
  const source = blankMissing
    ? data.train.source?.name || firstStop?.name || ""
    : data.train.source?.name
      || firstStop?.name
      || data.train.source?.code
      || firstStop?.code
      || fallbackData?.train?.source?.name
      || fallbackFirstStop?.name
      || fallbackData?.train?.source?.code
      || fallbackFirstStop?.code
      || "";
  const destination = blankMissing
    ? data.train.destination?.name || lastStop?.name || ""
    : data.train.destination?.name
      || lastStop?.name
      || data.train.destination?.code
      || lastStop?.code
      || fallbackData?.train?.destination?.name
      || fallbackLastStop?.name
      || fallbackData?.train?.destination?.code
      || fallbackLastStop?.code
      || "";
  const fallbackVia = fallbackStops.slice(1, -1).slice(0, 3);
  const via = routeStops.slice(1, -1).slice(0, 3).map((stop, index) => {
    if (typeof stop.station?.name === "string" && (stop.station.name || blankMissing)) {
      return stop.station.name;
    }
    if (stop.station?.code) return stop.station.code;
    const fallbackStop = fallbackVia[index]?.station;
    return fallbackStop?.name || fallbackStop?.code || "";
  }).filter(Boolean);

  return { source, destination, via };
}

function usesOnlyLatinLetters(value) {
  const letters = value.match(/\p{L}/gu) || [];
  return letters.length > 0 && letters.every((letter) => /\p{Script=Latin}/u.test(letter));
}

function localizedText(value, englishValue, language) {
  const text = typeof value === "string" ? value.trim() : "";
  if (!text) return "";
  if (language === "en") return text;

  const normalizedText = text.toLocaleLowerCase();
  const normalizedEnglish = typeof englishValue === "string" ? englishValue.trim().toLocaleLowerCase() : "";
  return normalizedText === normalizedEnglish || usesOnlyLatinLetters(text) ? "" : text;
}

function regionalRouteDetails(data, fallbackData, language) {
  const routeStops = data.route.filter((stop) => stop.isHalt !== false);
  const fallbackStops = fallbackData.route.filter((stop) => stop.isHalt !== false);
  const source = localizedText(data.train.source?.name, fallbackData.train.source?.name, language)
    || localizedText(routeStops[0]?.station?.name, fallbackStops[0]?.station?.name, language);
  const destination = localizedText(
    data.train.destination?.name,
    fallbackData.train.destination?.name,
    language,
  ) || localizedText(
    routeStops[routeStops.length - 1]?.station?.name,
    fallbackStops[fallbackStops.length - 1]?.station?.name,
    language,
  );
  const via = routeStops.slice(1, -1).slice(0, 3).map((stop, index) => {
    const englishStop = localizedStopFor(stop, index + 1, fallbackStops);
    return localizedText(stop.station?.name, englishStop?.station?.name, language);
  }).filter(Boolean);

  return { source, destination, via };
}

function showStatus(message, kind = "") {
  formStatus.textContent = message;
  formStatus.dataset.kind = kind;
}

function apiErrorMessage(payload, status) {
  return payload?.error?.message || payload?.message || `Request failed (${status}).`;
}

async function requestJson(url, signal, options = {}) {
  const response = await fetch(url, { ...options, signal });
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

async function translateMissingRl2Values(englishData, rl2Data, language, signal) {
  if (language === "en") return { data: rl2Data, error: "" };

  const translatedData = JSON.parse(JSON.stringify(rl2Data));
  const englishStops = englishData.route.filter((stop) => stop.isHalt !== false);
  const localizedStops = translatedData.route.filter((stop) => stop.isHalt !== false);
  const candidates = [];
  const addCandidate = (englishValue, localizedValue, assign) => {
    if (typeof englishValue !== "string" || !englishValue.trim()) return;
    const englishText = englishValue.trim();
    const localizedText = typeof localizedValue === "string" ? localizedValue.trim() : "";
    if (localizedText && localizedText.toLocaleLowerCase() !== englishText.toLocaleLowerCase()) {
      if (!usesOnlyLatinLetters(localizedText)) return;
    }
    candidates.push({ text: englishText, assign });
  };
  const englishSource = englishData.train.source?.name || englishStops[0]?.station?.name;
  const englishDestination = englishData.train.destination?.name
    || englishStops[englishStops.length - 1]?.station?.name;

  addCandidate(englishData.train.name, translatedData.train.name, (value) => {
    translatedData.train.name = value;
  });
  if (translatedData.train.source?.name) {
    addCandidate(englishSource, translatedData.train.source.name, (value) => {
      translatedData.train.source.name = value;
    });
  }
  if (translatedData.train.destination?.name) {
    addCandidate(englishDestination, translatedData.train.destination.name, (value) => {
      translatedData.train.destination.name = value;
    });
  }

  localizedStops.forEach((stop, index) => {
    const englishStop = localizedStopFor(stop, index, englishStops);
    addCandidate(englishStop?.station?.name, stop.station?.name, (value) => {
      stop.station.name = value;
    });
  });

  const uniqueTexts = [...new Set(candidates.map(({ text }) => text))];
  const translations = new Map();
  let translationError = "";
  for (let offset = 0; offset < uniqueTexts.length; offset += 100) {
    const batch = uniqueTexts.slice(offset, offset + 100);
    if (translationError) {
      batch.forEach((text) => translations.set(text, ""));
      continue;
    }

    try {
      const result = await requestJson("/api/translate", signal, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ targetLanguage: language, texts: batch }),
      });
      if (!Array.isArray(result.translatedTexts) || result.translatedTexts.length !== batch.length) {
        throw new Error("Sarvam returned an unexpected number of translations.");
      }
      batch.forEach((text, index) => translations.set(text, result.translatedTexts[index]));
    } catch (error) {
      if (error.name === "AbortError") throw error;
      translationError = error.message || "Sarvam translation failed.";
      batch.forEach((text) => translations.set(text, ""));
    }
  }
  candidates.forEach((candidate) => candidate.assign(translations.get(candidate.text)));

  return { data: translatedData, error: translationError };
}

function applyLocalizedFields(
  templateStop,
  stop,
  index,
  data,
  fallbackData,
  slot,
  language,
  rl2TranslationFailed = false,
) {
  const localizedStops = data.route.filter((candidate) => candidate.isHalt !== false);
  const localizedStop = localizedStopFor(stop, index, localizedStops);
  const languageSuffix = `_${slot}`;
  const boardText = regionalBoardText[language];
  if (!boardText) throw new Error("The selected language does not have station-board translations.");
  const trainNameKey = `tr_nm${languageSuffix}`;
  const trainRouteKey = `tr_route${languageSuffix}`;
  const stationNameKey = `st_name${languageSuffix}`;
  if (slot === "rl2") {
    const route = regionalRouteDetails(data, fallbackData, language);
    templateStop[trainNameKey] = localizedText(data.train.name, fallbackData.train.name, language);
    templateStop[trainRouteKey] = route.source && route.destination
      ? formatRegionalRoute(language, route.source, route.destination)
      : "";
  } else {
    const sourceName = data.train.source?.name
      || data.train.source?.code
      || fallbackData?.train?.source?.name
      || fallbackData?.train?.source?.code
      || "";
    const destinationName = data.train.destination?.name
      || data.train.destination?.code
      || fallbackData?.train?.destination?.name
      || fallbackData?.train?.destination?.code
      || "";

    templateStop[trainNameKey] = data.train.name || templateStop.tr_nm_en || "";
    if (sourceName && destinationName) {
      templateStop[trainRouteKey] = formatRegionalRoute(language, sourceName, destinationName);
    }
  }
  templateStop[stationNameKey] = slot === "rl2" && rl2TranslationFailed
    ? localizedText(localizedStop?.station?.name, stop.station?.name, language)
    : localizedStop?.station?.name || templateStop.st_name_en || "";
  templateStop[slot] = languageNames[language];
  templateStop[`f_msg2${languageSuffix}`] = boardText.thanks;
  templateStop[`f_msg3${languageSuffix}`] = boardText.alightFirst;
  templateStop[`f_msg4${languageSuffix}`] = boardText.alightCarefully;
  templateStop[`ss_speed${languageSuffix}`] = boardText.speed;
  templateStop[`ss_curr_time${languageSuffix}`] = boardText.currentTime;
  templateStop[`ss_next_stn${languageSuffix}`] = boardText.nextStation;
  templateStop[`ss_next_dist${languageSuffix}`] = boardText.distance;
  templateStop[`ss_eta${languageSuffix}`] = boardText.eta;
}

function buildTemplate(template, englishData, rl1Data, rl2Data, hindiData, rl1, rl2, rl2TranslationFailed = false) {
  if (!Array.isArray(template?.routeData?.st_list) || template.routeData.st_list.length === 0) {
    throw new Error("The route JSON template has an unexpected format.");
  }

  const stops = englishData.route.filter((stop) => stop.isHalt !== false);
  if (stops.length === 0) throw new Error("No halting stations were returned for this train.");
  const hindiStops = hindiData.route.filter((stop) => stop.isHalt !== false);

  const exported = JSON.parse(JSON.stringify(template));
  const originalStops = exported.routeData.st_list;
  const welcomeMessageRl1 = welcomeMessages[rl1];
  const welcomeMessageRl2 = welcomeMessages[rl2];
  if (!welcomeMessageRl1 || !welcomeMessageRl2) throw new Error("A selected regional language is not supported.");
  const englishRoute = localizedRouteDetails(englishData);
  const hindiRoute = localizedRouteDetails(hindiData);
  const rl1Route = localizedRouteDetails(rl1Data, englishData);
  const rl2Route = localizedRouteDetails(
    rl2Data,
    rl2TranslationFailed ? undefined : englishData,
    rl2TranslationFailed,
  );
  const trainNumber = englishData.train.number;
  const trainNumberText = trainNumber === null || trainNumber === undefined ? "" : String(trainNumber);
  const englishTrainName = englishData.train.name || "";
  const hindiTrainName = hindiData.train.name || "";
  if (!hindiTrainName) throw new Error("Hindi train name is unavailable for this train.");
  if (!hindiRoute.source || !hindiRoute.destination) {
    throw new Error("Hindi route names are unavailable for this train.");
  }
  const hindiTrainRoute = `${hindiRoute.source} से ${hindiRoute.destination} तक`;
  const englishWelcomeTrain = [trainNumberText, englishTrainName].filter(Boolean).join(" ");
  const hindiWelcomeTrain = [trainNumberText, hindiTrainName].filter(Boolean).join(" ");
  const messageValues = (data, route, language, fallbackName) => {
    return {
      number: trainNumber === null || trainNumber === undefined ? "" : spellTrainNumber(trainNumber, language),
      name: data.train.name || fallbackName || "",
      source: route.source,
      destination: route.destination,
    };
  };
  const rl1Messages = messageValues(rl1Data, rl1Route, rl1, englishTrainName);
  const rl2Messages = messageValues(
    rl2Data,
    rl2Route,
    rl2,
    rl2TranslationFailed ? "" : englishTrainName,
  );
  exported.routeData.st_list = stops.map((_, index) =>
    JSON.parse(JSON.stringify(originalStops[index] || originalStops[originalStops.length - 1])),
  );
  const sourceName = englishData.train.source?.name || englishData.train.source?.code;
  const destinationName = englishData.train.destination?.name || englishData.train.destination?.code;

  stops.forEach((stop, index) => {
    const templateStop = exported.routeData.st_list[index];
    templateStop.w_msg_rl1 = welcomeMessageRl1;
    templateStop.w_msg_rl2 = welcomeMessageRl2;
    templateStop.w_msg1_rl1 = formatRegionalMessage(rl1, "trainWelcome", rl1Messages);
    templateStop.w_msg2_rl1 = formatRegionalMessage(rl1, "route", rl1Messages);
    templateStop.w_msg3_rl1 = formatRegionalMessage(rl1, "journey", rl1Messages);
    templateStop.w_msg1_rl2 = formatRegionalMessage(rl2, "trainWelcome", rl2Messages);
    templateStop.w_msg2_rl2 = formatRegionalMessage(rl2, "route", rl2Messages);
    templateStop.w_msg3_rl2 = formatRegionalMessage(rl2, "journey", rl2Messages);
    templateStop.w_msg1_en = `WELCOME TO TRAIN NO. ${englishWelcomeTrain}`.toUpperCase();
    templateStop.w_msg2_en = `THIS TRAIN IS FROM ${englishRoute.source} TO ${englishRoute.destination}`.toUpperCase();
    templateStop.w_msg1_hi = `गाड़ी संख्या ${hindiWelcomeTrain} में आपका स्वागत है`;
    templateStop.w_msg2_hi = `यह गाड़ी ${hindiRoute.source} से ${hindiRoute.destination} तक जाएगी`;
    if (trainNumber !== null && trainNumber !== undefined) {
      templateStop.tr_no_en = String(trainNumber);
      templateStop.tr_no_hi = String(trainNumber);
      templateStop.tr_no_rl1 = spellTrainNumber(trainNumber, rl1);
      templateStop.tr_no_rl2 = spellTrainNumber(trainNumber, rl2);
    }
    templateStop.tr_via_en = englishRoute.via.join(",").toUpperCase();
    templateStop.tr_via_hi = hindiRoute.via.length ? `${hindiRoute.via.join(", ")} होते हुए` : "";
    templateStop.tr_via_rl1 = rl1Route.via.join(", ");
    templateStop.tr_via_rl2 = regionalRouteDetails(rl2Data, englishData, rl2).via.join(", ");
    if (englishData.train.name) templateStop.tr_nm_en = englishData.train.name.toUpperCase();
    if (sourceName && destinationName) {
      templateStop.tr_route_en = `FROM ${sourceName} TO ${destinationName}`.toUpperCase();
    }
    templateStop.tr_nm_hi = hindiTrainName;
    templateStop.tr_route_hi = hindiTrainRoute;

    templateStop.st_no = index + 1;
    const zone = stop.station?.zone ?? stop.zone;
    templateStop.tr_zone = typeof zone === "string" ? zone.trim() : "";
    if (stop.station?.code) templateStop.st_code = stop.station.code;
    if (stop.station?.name) templateStop.st_name_en = stop.station.name;
    const hindiStop = localizedStopFor(stop, index, hindiStops);
    if (!hindiStop?.station?.name) {
      const station = stop.station?.code || stop.station?.name || `route stop ${index + 1}`;
      throw new Error(`Hindi station name is unavailable for ${station}.`);
    }
    templateStop.st_name_hi = hindiStop.station.name;
    if (Number.isFinite(stop.station?.lat)) templateStop.gps_lat = stop.station.lat;
    if (Number.isFinite(stop.station?.lng)) templateStop.gps_lon = stop.station.lng;
    if (stop.distance !== null && stop.distance !== undefined && Number.isFinite(Number(stop.distance))) {
      templateStop.dist_km = Math.trunc(Number(stop.distance));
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

    applyLocalizedFields(templateStop, stop, index, rl1Data, englishData, "rl1", rl1);
    applyLocalizedFields(
      templateStop,
      stop,
      index,
      rl2Data,
      englishData,
      "rl2",
      rl2,
      rl2TranslationFailed,
    );
    if (typeof templateStop.st_name_en === "string") {
      templateStop.st_name_en = templateStop.st_name_en.toUpperCase();
    }
  });

  const finalStop = exported.routeData.st_list[exported.routeData.st_list.length - 1];
  const rl1LastStationMessage = lastStationMessages[rl1];
  const rl2LastStationMessage = lastStationMessages[rl2];
  if (!rl1LastStationMessage || !rl2LastStationMessage) {
    throw new Error("The selected language does not have a final-station message.");
  }
  finalStop.f_msg1_hi = lastStationMessages.hi;
  finalStop.f_msg1_en = "This is the last station of this route. This train terminates here.".toUpperCase();
  finalStop.f_msg1_rl1 = rl1LastStationMessage;
  finalStop.f_msg1_rl2 = rl2LastStationMessage;
  for (const field of [
    "w_msg1_hi",
    "w_msg2_hi",
    "w_msg3_hi",
    "w_msg1_en",
    "w_msg2_en",
    "w_msg3_en",
    "w_msg_rl1",
    "w_msg1_rl1",
    "w_msg2_rl1",
    "w_msg3_rl1",
    "w_msg_rl2",
    "w_msg1_rl2",
    "w_msg2_rl2",
    "w_msg3_rl2",
  ]) {
    delete finalStop[field];
  }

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
    const trainRequests = new Map();
    const fetchTrain = (language) => {
      if (!trainRequests.has(language)) {
        trainRequests.set(
          language,
          requestJson(`/api/trains/${encodedNumber}?lang=${encodeURIComponent(language)}`, controller.signal),
        );
      }
      return trainRequests.get(language);
    };
    const [englishResult, rl1Result, rl2Result, template] = await Promise.all([
      fetchTrain("en"),
      fetchTrain(rl1),
      fetchTrain(rl2),
      requestJson("/route-template.json", controller.signal),
    ]);
    const hindiResult = rl1 === "hi"
      ? rl1Result
      : rl2 === "hi"
        ? rl2Result
        : await fetchTrain("hi");
    const englishData = englishResult.data;
    const rl1Data = rl1Result.data;
    const rl2Data = rl2Result.data;
    const hindiData = hindiResult.data;
    if (![englishData, rl1Data, rl2Data, hindiData].every((data) => data?.train && Array.isArray(data.route))) {
      throw new Error("RailRadar returned a train schedule in an unexpected format.");
    }

    showStatus("Translating missing RL2 values…");
    const rl2Translation = await translateMissingRl2Values(englishData, rl2Data, rl2, controller.signal);
    const exported = buildTemplate(
      template,
      englishData,
      rl1Data,
      rl2Translation.data,
      hindiData,
      rl1,
      rl2,
      Boolean(rl2Translation.error),
    );
    downloadJson(exported, englishData.train.number || trainNumber);
    if (rl2Translation.error) {
      showStatus(
        `Route JSON generated, but some RL2 fields are blank because Sarvam translation failed: ${rl2Translation.error}`,
        "warning",
      );
    } else {
      showStatus(`Route JSON generated for train ${englishData.train.number || trainNumber}.`, "success");
    }
  } catch (error) {
    showStatus(error.message || "Could not generate the route JSON. Please try again.", "error");
  } finally {
    generateButton.disabled = false;
    generateButton.classList.remove("is-loading");
    generateButton.querySelector("span").textContent = "Generate JSON";
  }
});
