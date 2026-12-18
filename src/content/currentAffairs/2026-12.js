// Current affairs for December 2026, written in our own words from PIB press releases (one source link per item).
const pr = (n) => `https://www.pib.gov.in/PressReleasePage.aspx?PRID=${n}`;
const pib = (en, hi) => ({ name: 'PIB', url: pr(en), ...(hi && { urlHi: pr(hi) }) });

export default [
  {
    id: 'ca-2026-12-01-world-aids-day',
    date: '2026-12-01',
    category: 'days',
    title: { en: 'World AIDS Day 2026: “Ending AIDS Starts with Access”', hi: 'विश्व एड्स दिवस 2026: “Ending AIDS Starts with Access”' },
    summary: {
      en: 'World AIDS Day was marked on 1 December 2026 with the theme “Ending AIDS Starts with Access”. In India, new HIV infections have fallen by 60.6% since 2010 (42% worldwide) and AIDS-related deaths by 89.1% (57% worldwide). India is set to become the 12th country to reach all three 95-95-95 targets, and its free helpline is 1097.',
      hi: 'विश्व एड्स दिवस 1 दिसंबर 2026 को “Ending AIDS Starts with Access” (एड्स का अंत पहुँच से शुरू होता है) थीम के साथ मनाया गया। भारत में 2010 से नए HIV संक्रमण 60.6% घटे हैं (दुनिया में 42%) और एड्स से जुड़ी मौतें 89.1% घटी हैं (दुनिया में 57%)। भारत तीनों 95-95-95 लक्ष्य पूरे करने वाला 12वाँ देश बनने वाला है, और इसकी मुफ़्त हेल्पलाइन 1097 है।',
    },
    source: pib(2344250, 2344375),
    questions: [
      {
        question: { en: 'What was the theme of World AIDS Day 2026?', hi: 'विश्व एड्स दिवस 2026 की थीम क्या थी?' },
        options: { en: ['Take the Rights Path', 'Ending AIDS Starts with Access', 'Equalize', 'Let Communities Lead'], hi: ['Take the Rights Path', 'Ending AIDS Starts with Access', 'Equalize', 'Let Communities Lead'] },
        answer: 1,
        explanation: { en: 'The 2026 theme was “Ending AIDS Starts with Access”. The goal is to end AIDS as a public health threat by 2030.', hi: '2026 की थीम “Ending AIDS Starts with Access” थी। लक्ष्य 2030 तक एड्स को जन स्वास्थ्य के लिए ख़तरे के रूप में ख़त्म करना है।' },
      },
      {
        question: { en: 'By how much have new HIV infections in India fallen since 2010, as per the World AIDS Day 2026 release?', hi: 'विश्व एड्स दिवस 2026 की विज्ञप्ति के अनुसार 2010 से भारत में नए HIV संक्रमण कितने घटे हैं?' },
        options: { en: ['42%', '57%', '60.6%', '89.1%'], hi: ['42%', '57%', '60.6%', '89.1%'] },
        answer: 2,
        explanation: { en: 'New infections in India fell by 60.6% since 2010, against 42% worldwide. AIDS-related deaths fell by 89.1%.', hi: '2010 से भारत में नए संक्रमण 60.6% घटे, जबकि दुनिया में 42% घटे। एड्स से जुड़ी मौतें 89.1% घटीं।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-01-poverty-world-bank',
    date: '2026-12-01',
    category: 'economy',
    title: { en: 'World Bank data: extreme poverty in India falls to 2.6%', hi: 'विश्व बैंक के आँकड़े: भारत में अत्यधिक गरीबी 2.6% पर' },
    summary: {
      en: 'World Bank figures from October 2026 show that extreme poverty in India, measured at $3.00 a day, fell from 27.1% in 2011 to 2.6% in 2023. At the $4.20 a day line, poverty fell from 57.7% to 16.1%. India’s Gini index, a measure of inequality, fell from 28.8 to 23.0.',
      hi: 'अक्टूबर 2026 के विश्व बैंक के आँकड़े बताते हैं कि भारत में $3.00 प्रतिदिन पर मापी गई अत्यधिक गरीबी 2011 के 27.1% से घटकर 2023 में 2.6% रह गई। $4.20 प्रतिदिन की रेखा पर गरीबी 57.7% से घटकर 16.1% हुई। असमानता का माप, भारत का गिनी सूचकांक, 28.8 से घटकर 23.0 हुआ।',
    },
    source: pib(2344145, 2344669),
    questions: [
      {
        question: { en: 'As per World Bank figures cited by PIB, what was India’s extreme poverty rate ($3.00 a day) in 2023?', hi: 'PIB द्वारा बताए गए विश्व बैंक के आँकड़ों के अनुसार 2023 में भारत में अत्यधिक गरीबी ($3.00 प्रतिदिन) की दर कितनी थी?' },
        options: { en: ['2.6%', '5.3%', '12.9%', '27.1%'], hi: ['2.6%', '5.3%', '12.9%', '27.1%'] },
        answer: 0,
        explanation: { en: 'Extreme poverty fell from 27.1% in 2011 to 2.6% in 2023.', hi: 'अत्यधिक गरीबी 2011 के 27.1% से घटकर 2023 में 2.6% रह गई।' },
      },
      {
        question: { en: 'India’s Gini index fell from 28.8 to what value, as per the World Bank figures cited by PIB?', hi: 'PIB द्वारा बताए गए विश्व बैंक के आँकड़ों के अनुसार भारत का गिनी सूचकांक 28.8 से घटकर कितना हुआ?' },
        options: { en: ['25.5', '23.0', '20.1', '32.6'], hi: ['25.5', '23.0', '20.1', '32.6'] },
        answer: 1,
        explanation: { en: 'The Gini index measures inequality. India’s fell from 28.8 to 23.0.', hi: 'गिनी सूचकांक असमानता मापता है। भारत का गिनी सूचकांक 28.8 से घटकर 23.0 हुआ।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-01-hornbill-festival',
    date: '2026-12-01',
    category: 'days',
    title: { en: 'President opens the 27th Hornbill Festival in Nagaland', hi: 'राष्ट्रपति ने नागालैंड में 27वें हॉर्नबिल महोत्सव का उद्घाटन किया' },
    summary: {
      en: 'President Droupadi Murmu inaugurated the 27th Hornbill Festival at Kisama Heritage Village in Nagaland on 1 December 2026. The festival is known as the “Festival of Festivals”.',
      hi: 'राष्ट्रपति द्रौपदी मुर्मु ने 1 दिसंबर 2026 को नागालैंड के किसामा हेरिटेज विलेज में 27वें हॉर्नबिल महोत्सव का उद्घाटन किया। इस महोत्सव को “त्योहारों का त्योहार” कहा जाता है।',
    },
    source: pib(2344557, 2344558),
    questions: [
      {
        question: { en: 'The Hornbill Festival is held in which state?', hi: 'हॉर्नबिल महोत्सव किस राज्य में होता है?' },
        options: { en: ['Mizoram', 'Manipur', 'Nagaland', 'Meghalaya'], hi: ['मिज़ोरम', 'मणिपुर', 'नागालैंड', 'मेघालय'] },
        answer: 2,
        explanation: { en: 'The Hornbill Festival is held at Kisama Heritage Village in Nagaland.', hi: 'हॉर्नबिल महोत्सव नागालैंड के किसामा हेरिटेज विलेज में होता है।' },
      },
      {
        question: { en: 'Which edition of the Hornbill Festival did the President inaugurate on 1 December 2026?', hi: 'राष्ट्रपति ने 1 दिसंबर 2026 को हॉर्नबिल महोत्सव के किस संस्करण का उद्घाटन किया?' },
        options: { en: ['25th', '26th', '27th', '30th'], hi: ['25वाँ', '26वाँ', '27वाँ', '30वाँ'] },
        answer: 2,
        explanation: { en: 'It was the 27th Hornbill Festival, called the “Festival of Festivals”.', hi: 'यह 27वाँ हॉर्नबिल महोत्सव था, जिसे “त्योहारों का त्योहार” कहा जाता है।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-02-human-development-report',
    date: '2026-12-02',
    category: 'international',
    title: { en: 'UNDP report: India enters the high human development group', hi: 'UNDP रिपोर्ट: भारत उच्च मानव विकास समूह में' },
    summary: {
      en: 'The UNDP Human Development Report 2026, released on 1 December, places India in the High human development category for the first time. India’s Human Development Index value is 0.700, up from 0.436 in 1990; the High band runs from 0.700 to 0.799. Life expectancy is 72.5 years and gross national income per person is $10,332.',
      hi: '1 दिसंबर को जारी UNDP मानव विकास रिपोर्ट 2026 में भारत पहली बार उच्च मानव विकास श्रेणी में आया है। भारत का मानव विकास सूचकांक मान 0.700 है, जो 1990 में 0.436 था; उच्च श्रेणी 0.700 से 0.799 तक है। जीवन प्रत्याशा 72.5 वर्ष है और प्रति व्यक्ति सकल राष्ट्रीय आय $10,332 है।',
    },
    source: pib(2344817, 2345218),
    questions: [
      {
        question: { en: 'What is India’s Human Development Index value in the UNDP Human Development Report 2026?', hi: 'UNDP मानव विकास रिपोर्ट 2026 में भारत का मानव विकास सूचकांक मान क्या है?' },
        options: { en: ['0.644', '0.685', '0.700', '0.752'], hi: ['0.644', '0.685', '0.700', '0.752'] },
        answer: 2,
        explanation: { en: 'India’s HDI value is 0.700, up from 0.436 in 1990. This puts India in the High category for the first time.', hi: 'भारत का HDI मान 0.700 है, जो 1990 में 0.436 था। इससे भारत पहली बार उच्च श्रेणी में आया।' },
      },
      {
        question: { en: 'In which human development category does India appear for the first time in the 2026 report?', hi: '2026 की रिपोर्ट में भारत पहली बार किस मानव विकास श्रेणी में आया है?' },
        options: { en: ['Low', 'Medium', 'High', 'Very high'], hi: ['निम्न', 'मध्यम', 'उच्च', 'बहुत उच्च'] },
        answer: 2,
        explanation: { en: 'India entered the High human development category, which covers HDI values from 0.700 to 0.799.', hi: 'भारत उच्च मानव विकास श्रेणी में आया, जिसमें 0.700 से 0.799 तक के HDI मान आते हैं।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-02-niti-food-security',
    date: '2026-12-02',
    category: 'schemes',
    title: { en: 'NITI Aayog releases a book on a decade of the food security law', hi: 'नीति आयोग ने खाद्य सुरक्षा कानून के एक दशक पर पुस्तक जारी की' },
    summary: {
      en: 'NITI Aayog Vice Chairman Dr Ashok Kumar Lahiri launched the compendium “Fighting Hunger and Malnutrition: The India Story”. It marks a decade of the National Food Security Act, 2013, which was fully in force by 2016. The release says the food schemes reach more than 100 crore people, including 81 crore under the Targeted Public Distribution System.',
      hi: 'नीति आयोग के उपाध्यक्ष डॉ. अशोक कुमार लाहिड़ी ने संकलन “Fighting Hunger and Malnutrition: The India Story” जारी किया। यह राष्ट्रीय खाद्य सुरक्षा अधिनियम, 2013 के एक दशक को दर्शाता है, जो 2016 तक पूरी तरह लागू हो गया था। विज्ञप्ति के अनुसार खाद्य योजनाएँ 100 करोड़ से ज़्यादा लोगों तक पहुँचती हैं, जिनमें लक्षित सार्वजनिक वितरण प्रणाली के तहत 81 करोड़ लोग हैं।',
    },
    source: pib(2344823, 2344897),
    questions: [
      {
        question: { en: 'The NITI Aayog compendium “Fighting Hunger and Malnutrition: The India Story” marks a decade of which law?', hi: 'नीति आयोग का संकलन “Fighting Hunger and Malnutrition: The India Story” किस कानून के एक दशक को दर्शाता है?' },
        options: { en: ['MGNREGA, 2005', 'National Food Security Act, 2013', 'Right to Education Act, 2009', 'Consumer Protection Act, 2019'], hi: ['मनरेगा, 2005', 'राष्ट्रीय खाद्य सुरक्षा अधिनियम, 2013', 'शिक्षा का अधिकार अधिनियम, 2009', 'उपभोक्ता संरक्षण अधिनियम, 2019'] },
        answer: 1,
        explanation: { en: 'It marks a decade of the National Food Security Act, 2013, which was fully in force by 2016.', hi: 'यह राष्ट्रीय खाद्य सुरक्षा अधिनियम, 2013 के एक दशक को दर्शाता है, जो 2016 तक पूरी तरह लागू हुआ।' },
      },
      {
        question: { en: 'About how many people are covered under the Targeted Public Distribution System, as per the NITI Aayog release?', hi: 'नीति आयोग की विज्ञप्ति के अनुसार लक्षित सार्वजनिक वितरण प्रणाली के तहत लगभग कितने लोग हैं?' },
        options: { en: ['50 crore', '67 crore', '81 crore', '95 crore'], hi: ['50 करोड़', '67 करोड़', '81 करोड़', '95 करोड़'] },
        answer: 2,
        explanation: { en: 'About 81 crore people are covered under TPDS, out of more than 100 crore people reached by the food schemes.', hi: 'खाद्य योजनाओं से जुड़े 100 करोड़ से ज़्यादा लोगों में से लगभग 81 करोड़ लोग TPDS के तहत हैं।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-02-drdo-chairman',
    date: '2026-12-02',
    category: 'appointments',
    title: { en: 'Dr Jagannath Nayak takes over as DRDO Chairman', hi: 'डॉ. जगन्नाथ नायक DRDO के अध्यक्ष बने' },
    summary: {
      en: 'Dr Jagannath Nayak took over as Chairman of the Defence Research and Development Organisation (DRDO) on 2 December 2026. He was earlier Director General (Missiles and Strategic Systems). He led fibre optic gyroscope work at the Research Centre Imarat, Hyderabad, and India’s first directed energy weapon at CHESS.',
      hi: 'डॉ. जगन्नाथ नायक ने 2 दिसंबर 2026 को रक्षा अनुसंधान एवं विकास संगठन (DRDO) के अध्यक्ष का पद संभाला। वे पहले महानिदेशक (मिसाइल और सामरिक प्रणाली) थे। उन्होंने हैदराबाद के रिसर्च सेंटर इमारत में फ़ाइबर ऑप्टिक जायरोस्कोप के काम और CHESS में भारत के पहले निर्देशित ऊर्जा हथियार का नेतृत्व किया।',
    },
    source: pib(2344846, 2344881),
    questions: [
      {
        question: { en: 'Who took over as Chairman of DRDO on 2 December 2026?', hi: '2 दिसंबर 2026 को DRDO के अध्यक्ष का पद किसने संभाला?' },
        options: { en: ['Samir V Kamat', 'Jagannath Nayak', 'V Narayanan', 'Rajesh Kumar Singh'], hi: ['समीर वी कामत', 'जगन्नाथ नायक', 'वी नारायणन', 'राजेश कुमार सिंह'] },
        answer: 1,
        explanation: { en: 'Dr Jagannath Nayak became DRDO Chairman on 2 December 2026. He was earlier Director General (Missiles and Strategic Systems).', hi: 'डॉ. जगन्नाथ नायक 2 दिसंबर 2026 को DRDO के अध्यक्ष बने। वे पहले महानिदेशक (मिसाइल और सामरिक प्रणाली) थे।' },
      },
      {
        question: { en: 'Before becoming DRDO Chairman, Dr Jagannath Nayak was Director General of which DRDO cluster?', hi: 'DRDO अध्यक्ष बनने से पहले डॉ. जगन्नाथ नायक DRDO के किस समूह के महानिदेशक थे?' },
        options: { en: ['Aeronautical Systems', 'Missiles and Strategic Systems', 'Naval Systems and Materials', 'Electronics and Communication Systems'], hi: ['वैमानिकी प्रणाली', 'मिसाइल और सामरिक प्रणाली', 'नौसेना प्रणाली और सामग्री', 'इलेक्ट्रॉनिक्स और संचार प्रणाली'] },
        answer: 1,
        explanation: { en: 'He was Director General (Missiles and Strategic Systems) before taking over as Chairman.', hi: 'अध्यक्ष बनने से पहले वे महानिदेशक (मिसाइल और सामरिक प्रणाली) थे।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-02-warship-production-controller',
    date: '2026-12-02',
    category: 'appointments',
    title: { en: 'Vice Admiral Deepak Kumar Goswami is the new Controller of Warship Production and Acquisition', hi: 'वाइस एडमिरल दीपक कुमार गोस्वामी युद्धपोत उत्पादन और अधिग्रहण के नए नियंत्रक' },
    summary: {
      en: 'Vice Admiral Deepak Kumar Goswami took charge as Controller of Warship Production and Acquisition of the Indian Navy on 30 November 2026. He was commissioned into the Navy in 1988.',
      hi: 'वाइस एडमिरल दीपक कुमार गोस्वामी ने 30 नवंबर 2026 को भारतीय नौसेना के युद्धपोत उत्पादन और अधिग्रहण नियंत्रक का पद संभाला। उन्हें 1988 में नौसेना में कमीशन मिला था।',
    },
    source: pib(2344962),
    questions: [
      {
        question: { en: 'Who took charge as the Navy’s Controller of Warship Production and Acquisition on 30 November 2026?', hi: '30 नवंबर 2026 को नौसेना के युद्धपोत उत्पादन और अधिग्रहण नियंत्रक का पद किसने संभाला?' },
        options: { en: ['Krishna Swaminathan', 'Sanjay Bhalla', 'Deepak Kumar Goswami', 'Jagannath Nayak'], hi: ['कृष्णा स्वामीनाथन', 'संजय भल्ला', 'दीपक कुमार गोस्वामी', 'जगन्नाथ नायक'] },
        answer: 2,
        explanation: { en: 'Vice Admiral Deepak Kumar Goswami took charge on 30 November 2026. He was commissioned in 1988.', hi: 'वाइस एडमिरल दीपक कुमार गोस्वामी ने 30 नवंबर 2026 को पद संभाला। उन्हें 1988 में कमीशन मिला था।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-03-disability-awards',
    date: '2026-12-03',
    category: 'awards',
    title: { en: 'President gives National Awards for Empowerment of Persons with Disabilities 2026', hi: 'राष्ट्रपति ने दिव्यांगजन सशक्तिकरण राष्ट्रीय पुरस्कार 2026 दिए' },
    summary: {
      en: 'On the International Day of Persons with Disabilities, 3 December 2026, President Droupadi Murmu presented the National Awards for Empowerment of Persons with Disabilities in New Delhi. The release recalls the Rights of Persons with Disabilities Act, 2016.',
      hi: 'अंतर्राष्ट्रीय दिव्यांगजन दिवस, 3 दिसंबर 2026, को राष्ट्रपति द्रौपदी मुर्मु ने नई दिल्ली में दिव्यांगजन सशक्तिकरण राष्ट्रीय पुरस्कार दिए। विज्ञप्ति में दिव्यांगजन अधिकार अधिनियम, 2016 का उल्लेख है।',
    },
    source: pib(2345103, 2345106),
    questions: [
      {
        question: { en: 'The International Day of Persons with Disabilities is observed on which date?', hi: 'अंतर्राष्ट्रीय दिव्यांगजन दिवस किस तारीख को मनाया जाता है?' },
        options: { en: ['1 December', '3 December', '10 December', '14 December'], hi: ['1 दिसंबर', '3 दिसंबर', '10 दिसंबर', '14 दिसंबर'] },
        answer: 1,
        explanation: { en: 'It is observed on 3 December. On this day in 2026 the President gave the national awards for empowerment of persons with disabilities.', hi: 'यह 3 दिसंबर को मनाया जाता है। 2026 में इसी दिन राष्ट्रपति ने दिव्यांगजन सशक्तिकरण राष्ट्रीय पुरस्कार दिए।' },
      },
      {
        question: { en: 'The Rights of Persons with Disabilities Act was passed in which year?', hi: 'दिव्यांगजन अधिकार अधिनियम किस वर्ष पारित हुआ?' },
        options: { en: ['1995', '2005', '2016', '2019'], hi: ['1995', '2005', '2016', '2019'] },
        answer: 2,
        explanation: { en: 'The release refers to the Rights of Persons with Disabilities Act, 2016.', hi: 'विज्ञप्ति में दिव्यांगजन अधिकार अधिनियम, 2016 का उल्लेख है।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-04-henna-unesco',
    date: '2026-12-04',
    category: 'international',
    title: { en: 'Henna added to UNESCO’s intangible heritage list with India as a partner', hi: 'मेहंदी यूनेस्को की अमूर्त विरासत सूची में, भारत भी भागीदार' },
    summary: {
      en: 'UNESCO added “Henna: Rituals, Aesthetic and Social Practices” to its Representative List of the Intangible Cultural Heritage of Humanity on 3 December 2026. India joined this nomination, which was led by the UAE. The decision was taken at the 21st session of the Intergovernmental Committee in Xiamen, China, and India now has 17 elements on the list.',
      hi: 'यूनेस्को ने 3 दिसंबर 2026 को “Henna: Rituals, Aesthetic and Social Practices” (मेहंदी: रीति-रिवाज, सौंदर्य और सामाजिक प्रथाएँ) को मानवता की अमूर्त सांस्कृतिक विरासत की प्रतिनिधि सूची में जोड़ा। भारत इस नामांकन में शामिल हुआ, जिसका नेतृत्व संयुक्त अरब अमीरात (UAE) ने किया। यह फ़ैसला चीन के शियामेन में अंतर-सरकारी समिति के 21वें सत्र में हुआ, और अब इस सूची में भारत के 17 तत्व हैं।',
    },
    source: pib(2345493, 2345562),
    questions: [
      {
        question: { en: 'India joined the UNESCO nomination of henna that was led by which country?', hi: 'भारत मेहंदी के यूनेस्को नामांकन में शामिल हुआ। इसका नेतृत्व किस देश ने किया?' },
        options: { en: ['Saudi Arabia', 'United Arab Emirates', 'Egypt', 'Iran'], hi: ['सऊदी अरब', 'संयुक्त अरब अमीरात', 'मिस्र', 'ईरान'] },
        answer: 1,
        explanation: { en: 'The nomination of henna was led by the UAE, and India joined it. It was added to the list on 3 December 2026.', hi: 'मेहंदी के नामांकन का नेतृत्व UAE ने किया और भारत इसमें शामिल हुआ। इसे 3 दिसंबर 2026 को सूची में जोड़ा गया।' },
      },
      {
        question: { en: 'Where was the 21st session of UNESCO’s Intergovernmental Committee on intangible heritage held?', hi: 'अमूर्त विरासत पर यूनेस्को की अंतर-सरकारी समिति का 21वाँ सत्र कहाँ हुआ?' },
        options: { en: ['Paris, France', 'New Delhi, India', 'Xiamen, China', 'Abu Dhabi, UAE'], hi: ['पेरिस, फ़्रांस', 'नई दिल्ली, भारत', 'शियामेन, चीन', 'अबू धाबी, UAE'] },
        answer: 2,
        explanation: { en: 'The 21st session was held in Xiamen, China, where henna was added to the Representative List.', hi: '21वाँ सत्र चीन के शियामेन में हुआ, जहाँ मेहंदी को प्रतिनिधि सूची में जोड़ा गया।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-04-cheetah-day',
    date: '2026-12-04',
    category: 'environment',
    title: { en: 'International Cheetah Day: 4 new cubs at Kuno, India now has 66 cheetahs', hi: 'अंतर्राष्ट्रीय चीता दिवस: कूनो में 4 नए शावक, भारत में अब 66 चीते' },
    summary: {
      en: 'On International Cheetah Day, 4 December 2026, the Environment Ministry said that KOMG 2, a female cheetah brought from Botswana, gave birth to 4 cubs at Kuno. India now has 66 cheetahs, of which 47 were born in India. Cheetahs have been brought from Namibia, South Africa and Botswana, and also live in Gandhi Sagar and Veerangana Durgavati National Parks in Madhya Pradesh.',
      hi: 'अंतर्राष्ट्रीय चीता दिवस, 4 दिसंबर 2026, को पर्यावरण मंत्रालय ने बताया कि बोत्सवाना से लाई गई मादा चीता KOMG 2 ने कूनो में 4 शावकों को जन्म दिया। भारत में अब 66 चीते हैं, जिनमें से 47 भारत में जन्मे हैं। चीते नामीबिया, दक्षिण अफ़्रीका और बोत्सवाना से लाए गए हैं, और मध्य प्रदेश के गांधी सागर और वीरांगना दुर्गावती राष्ट्रीय उद्यानों में भी रहते हैं।',
    },
    source: pib(2345500, 2345563),
    questions: [
      {
        question: { en: 'International Cheetah Day is observed on which date?', hi: 'अंतर्राष्ट्रीय चीता दिवस किस तारीख को मनाया जाता है?' },
        options: { en: ['3 March', '29 July', '4 December', '22 May'], hi: ['3 मार्च', '29 जुलाई', '4 दिसंबर', '22 मई'] },
        answer: 2,
        explanation: { en: 'International Cheetah Day is on 4 December. On this day in 2026, India had 66 cheetahs.', hi: 'अंतर्राष्ट्रीय चीता दिवस 4 दिसंबर को है। 2026 में इस दिन भारत में 66 चीते थे।' },
      },
      {
        question: { en: 'How many cheetahs does India have, as per the Environment Ministry on 4 December 2026?', hi: '4 दिसंबर 2026 को पर्यावरण मंत्रालय के अनुसार भारत में कितने चीते हैं?' },
        options: { en: ['47', '54', '66', '72'], hi: ['47', '54', '66', '72'] },
        answer: 2,
        explanation: { en: 'India has 66 cheetahs. Of these, 47 were born in India.', hi: 'भारत में 66 चीते हैं। इनमें से 47 भारत में जन्मे हैं।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-04-human-rights-day',
    date: '2026-12-04',
    category: 'days',
    title: { en: 'NHRC to mark Human Rights Day on 10 December', hi: 'NHRC 10 दिसंबर को मानवाधिकार दिवस मनाएगा' },
    summary: {
      en: 'The National Human Rights Commission said it would mark Human Rights Day on 10 December 2026 at Vigyan Bhawan, New Delhi, with Vice-President C.P. Radhakrishnan as chief guest. The day marks the adoption of the Universal Declaration of Human Rights in 1948.',
      hi: 'राष्ट्रीय मानवाधिकार आयोग ने बताया कि वह 10 दिसंबर 2026 को नई दिल्ली के विज्ञान भवन में मानवाधिकार दिवस मनाएगा, जिसमें उपराष्ट्रपति सी.पी. राधाकृष्णन मुख्य अतिथि होंगे। यह दिन 1948 में मानवाधिकारों की सार्वभौम घोषणा अपनाए जाने की याद में है।',
    },
    source: pib(2345582, 2345614),
    questions: [
      {
        question: { en: 'Human Rights Day is observed on which date?', hi: 'मानवाधिकार दिवस किस तारीख को मनाया जाता है?' },
        options: { en: ['10 December', '1 December', '26 November', '24 October'], hi: ['10 दिसंबर', '1 दिसंबर', '26 नवंबर', '24 अक्टूबर'] },
        answer: 0,
        explanation: { en: 'Human Rights Day is on 10 December. It marks the adoption of the Universal Declaration of Human Rights in 1948.', hi: 'मानवाधिकार दिवस 10 दिसंबर को है। यह 1948 में मानवाधिकारों की सार्वभौम घोषणा अपनाए जाने की याद में है।' },
      },
      {
        question: { en: 'In which year was the Universal Declaration of Human Rights adopted?', hi: 'मानवाधिकारों की सार्वभौम घोषणा किस वर्ष अपनाई गई?' },
        options: { en: ['1945', '1948', '1950', '1966'], hi: ['1945', '1948', '1950', '1966'] },
        answer: 1,
        explanation: { en: 'It was adopted in 1948, and Human Rights Day on 10 December marks this.', hi: 'यह 1948 में अपनाई गई थी, और 10 दिसंबर का मानवाधिकार दिवस इसी की याद में है।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-04-navy-day-kochi',
    date: '2026-12-04',
    category: 'defence',
    title: { en: 'Navy Day 2026: operational demonstration held at Kochi', hi: 'नौसेना दिवस 2026: कोच्चि में ऑपरेशनल प्रदर्शन' },
    summary: {
      en: 'The Indian Navy held its Navy Day 2026 Operational Demonstration at Ernakulam Wharf, Kochi, on 3 December 2026. Chief of the Naval Staff Admiral Krishna Swaminathan was the chief guest. The theme was “Surakshit Sagar, Samridh Bharat”.',
      hi: 'भारतीय नौसेना ने 3 दिसंबर 2026 को कोच्चि के एर्नाकुलम घाट पर नौसेना दिवस 2026 का ऑपरेशनल प्रदर्शन किया। नौसेना प्रमुख एडमिरल कृष्णा स्वामीनाथन मुख्य अतिथि थे। थीम “सुरक्षित सागर, समृद्ध भारत” थी।',
    },
    source: pib(2345584, 2345607),
    questions: [
      {
        question: { en: 'In which city was the Navy Day 2026 Operational Demonstration held?', hi: 'नौसेना दिवस 2026 का ऑपरेशनल प्रदर्शन किस शहर में हुआ?' },
        options: { en: ['Visakhapatnam', 'Puri', 'Kochi', 'Mumbai'], hi: ['विशाखापत्तनम', 'पुरी', 'कोच्चि', 'मुंबई'] },
        answer: 2,
        explanation: { en: 'It was held at Ernakulam Wharf, Kochi, on 3 December 2026.', hi: 'यह 3 दिसंबर 2026 को कोच्चि के एर्नाकुलम घाट पर हुआ।' },
      },
      {
        question: { en: 'What was the theme of the Navy Day 2026 Operational Demonstration?', hi: 'नौसेना दिवस 2026 के ऑपरेशनल प्रदर्शन की थीम क्या थी?' },
        options: { en: ['Surakshit Sagar, Samridh Bharat', 'Sagar Se Samriddhi', 'Sashakt Nausena, Saksham Bharat', 'Samudra Suraksha, Rashtra Raksha'], hi: ['सुरक्षित सागर, समृद्ध भारत', 'सागर से समृद्धि', 'सशक्त नौसेना, सक्षम भारत', 'समुद्र सुरक्षा, राष्ट्र रक्षा'] },
        answer: 0,
        explanation: { en: 'The theme was “Surakshit Sagar, Samridh Bharat”, meaning safe seas, prosperous India.', hi: 'थीम “सुरक्षित सागर, समृद्ध भारत” थी।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-04-navy-day-nausena-bhawan',
    date: '2026-12-04',
    category: 'defence',
    title: { en: 'First Navy Day Ceremonial Divisions held at the new Nausena Bhawan', hi: 'नए नौसेना भवन में पहली बार नौसेना दिवस औपचारिक परेड' },
    summary: {
      en: 'The Indian Navy held its first Navy Day Ceremonial Divisions at the new Nausena Bhawan in New Delhi. Navy Day remembers the Navy’s victory at sea in the 1971 war.',
      hi: 'भारतीय नौसेना ने नई दिल्ली के नए नौसेना भवन में पहली बार नौसेना दिवस की औपचारिक परेड (सेरेमोनियल डिवीज़न) की। नौसेना दिवस 1971 के युद्ध में समुद्र में नौसेना की जीत की याद में मनाया जाता है।',
    },
    source: pib(2345844),
    questions: [
      {
        question: { en: 'Indian Navy Day remembers the Navy’s victory at sea in the war of which year?', hi: 'भारतीय नौसेना दिवस किस वर्ष के युद्ध में समुद्र में नौसेना की जीत की याद में मनाया जाता है?' },
        options: { en: ['1962', '1965', '1971', '1999'], hi: ['1962', '1965', '1971', '1999'] },
        answer: 2,
        explanation: { en: 'Navy Day commemorates the Navy’s victory at sea in 1971.', hi: 'नौसेना दिवस 1971 में समुद्र में नौसेना की जीत की याद में मनाया जाता है।' },
      },
      {
        question: { en: 'Where were the first Navy Day Ceremonial Divisions held in 2026?', hi: '2026 में पहली बार नौसेना दिवस की औपचारिक परेड कहाँ हुई?' },
        options: { en: ['INS Hamla, Mumbai', 'New Nausena Bhawan, New Delhi', 'INS Chilka, Odisha', 'Naval Base, Karwar'], hi: ['INS हमला, मुंबई', 'नया नौसेना भवन, नई दिल्ली', 'INS चिल्का, ओडिशा', 'नौसेना अड्डा, कारवार'] },
        answer: 1,
        explanation: { en: 'They were held at the new Nausena Bhawan in New Delhi for the first time.', hi: 'यह पहली बार नई दिल्ली के नए नौसेना भवन में हुई।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-05-vande-bharat-sleeper',
    date: '2026-12-05',
    category: 'economy',
    title: { en: 'Vande Bharat Sleeper trains run at 112% occupancy', hi: 'वंदे भारत स्लीपर ट्रेनों में 112% यात्री भराव' },
    summary: {
      en: 'Indian Railways said its 6 Vande Bharat Sleeper services ran at 112% occupancy from 22 January to 30 November 2026, carrying 6,31,078 passengers. The Mumbai-Bengaluru route was the highest at 122%. The other routes are Howrah-Guwahati (Kamakhya) and Banaras-Delhi; the trains have 16 coaches and the KAVACH safety system.',
      hi: 'भारतीय रेल ने बताया कि उसकी 6 वंदे भारत स्लीपर सेवाएँ 22 जनवरी से 30 नवंबर 2026 तक 112% भराव के साथ चलीं और 6,31,078 यात्रियों को ले गईं। मुंबई-बेंगलुरु मार्ग 122% के साथ सबसे ऊपर रहा। बाकी मार्ग हावड़ा-गुवाहाटी (कामाख्या) और बनारस-दिल्ली हैं; ट्रेनों में 16 डिब्बे और कवच सुरक्षा प्रणाली है।',
    },
    source: pib(2345903, 2345951),
    questions: [
      {
        question: { en: 'Which Vande Bharat Sleeper route had the highest occupancy, as per Indian Railways in December 2026?', hi: 'दिसंबर 2026 में भारतीय रेल के अनुसार किस वंदे भारत स्लीपर मार्ग पर सबसे ज़्यादा भराव रहा?' },
        options: { en: ['Howrah-Guwahati (Kamakhya)', 'Banaras-Delhi', 'Mumbai-Bengaluru', 'Jammu Tawi-Srinagar'], hi: ['हावड़ा-गुवाहाटी (कामाख्या)', 'बनारस-दिल्ली', 'मुंबई-बेंगलुरु', 'जम्मू तवी-श्रीनगर'] },
        answer: 2,
        explanation: { en: 'Mumbai-Bengaluru had the highest occupancy at 122%. The average for all 6 services was 112%.', hi: 'मुंबई-बेंगलुरु पर सबसे ज़्यादा 122% भराव रहा। सभी 6 सेवाओं का औसत 112% था।' },
      },
      {
        question: { en: 'How many coaches does a Vande Bharat Sleeper train have, as per the release?', hi: 'विज्ञप्ति के अनुसार वंदे भारत स्लीपर ट्रेन में कितने डिब्बे हैं?' },
        options: { en: ['12', '16', '20', '24'], hi: ['12', '16', '20', '24'] },
        answer: 1,
        explanation: { en: 'The trains have 16 coaches and are fitted with the KAVACH safety system.', hi: 'ट्रेनों में 16 डिब्बे हैं और इनमें कवच सुरक्षा प्रणाली लगी है।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-05-quantum-teaching-labs',
    date: '2026-12-05',
    category: 'science',
    title: { en: '23 more quantum teaching labs for undergraduates; total now 46', hi: 'स्नातक छात्रों के लिए 23 और क्वांटम शिक्षण प्रयोगशालाएँ; कुल 46' },
    summary: {
      en: 'Under the National Quantum Mission, 23 more undergraduate quantum teaching labs have been added, taking the total to 46 across 17 states and 2 Union Territories. The mission was launched in 2023 and has hubs at IISc Bengaluru, IIT Madras, IIT Bombay and IIT Delhi.',
      hi: 'राष्ट्रीय क्वांटम मिशन के तहत 23 और स्नातक क्वांटम शिक्षण प्रयोगशालाएँ जोड़ी गई हैं, जिससे 17 राज्यों और 2 केंद्र शासित प्रदेशों में इनकी कुल संख्या 46 हो गई है। यह मिशन 2023 में शुरू हुआ था और इसके हब IISc बेंगलुरु, IIT मद्रास, IIT बॉम्बे और IIT दिल्ली में हैं।',
    },
    source: pib(2346002, 2346038),
    questions: [
      {
        question: { en: 'How many undergraduate quantum teaching labs are there now under the National Quantum Mission?', hi: 'राष्ट्रीय क्वांटम मिशन के तहत अब कितनी स्नातक क्वांटम शिक्षण प्रयोगशालाएँ हैं?' },
        options: { en: ['23', '34', '46', '60'], hi: ['23', '34', '46', '60'] },
        answer: 2,
        explanation: { en: '23 more labs were added, taking the total to 46 across 17 states and 2 Union Territories.', hi: '23 और प्रयोगशालाएँ जुड़ने से 17 राज्यों और 2 केंद्र शासित प्रदेशों में कुल संख्या 46 हो गई।' },
      },
      {
        question: { en: 'In which year was India’s National Quantum Mission launched?', hi: 'भारत का राष्ट्रीय क्वांटम मिशन किस वर्ष शुरू हुआ?' },
        options: { en: ['2020', '2021', '2023', '2025'], hi: ['2020', '2021', '2023', '2025'] },
        answer: 2,
        explanation: { en: 'The National Quantum Mission was launched in 2023.', hi: 'राष्ट्रीय क्वांटम मिशन 2023 में शुरू हुआ।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-06-diving-support-craft-a21',
    date: '2026-12-06',
    category: 'defence',
    title: { en: 'Navy to commission Diving Support Craft A21 at Mumbai', hi: 'नौसेना मुंबई में डाइविंग सपोर्ट क्राफ़्ट A21 को शामिल करेगी' },
    summary: {
      en: 'The Indian Navy was to commission Diving Support Craft A21 at Mumbai on 8 December 2026. It is the 2nd of 5 such craft built by Titagarh Naval Systems Ltd, Kolkata. The craft has a catamaran hull, weighs about 380 tonnes and will serve with the Western Naval Command.',
      hi: 'भारतीय नौसेना को 8 दिसंबर 2026 को मुंबई में डाइविंग सपोर्ट क्राफ़्ट A21 को कमीशन करना था। यह कोलकाता की टीटागढ़ नेवल सिस्टम्स लिमिटेड द्वारा बनाए जा रहे 5 ऐसे जहाज़ों में से दूसरा (2) है। इसका ढाँचा कैटामरैन है, वज़न लगभग 380 टन है और यह पश्चिमी नौसेना कमान में काम करेगा।',
    },
    source: pib(2346403),
    questions: [
      {
        question: { en: 'Which company built the Navy’s Diving Support Craft A21?', hi: 'नौसेना का डाइविंग सपोर्ट क्राफ़्ट A21 किस कंपनी ने बनाया?' },
        options: { en: ['Garden Reach Shipbuilders and Engineers', 'Mazagon Dock Shipbuilders', 'Titagarh Naval Systems Ltd', 'Cochin Shipyard Ltd'], hi: ['गार्डन रीच शिपबिल्डर्स एंड इंजीनियर्स', 'मझगांव डॉक शिपबिल्डर्स', 'टीटागढ़ नेवल सिस्टम्स लिमिटेड', 'कोचीन शिपयार्ड लिमिटेड'] },
        answer: 2,
        explanation: { en: 'A21 was built by Titagarh Naval Systems Ltd, Kolkata. It is the 2nd of 5 diving support craft.', hi: 'A21 को कोलकाता की टीटागढ़ नेवल सिस्टम्स लिमिटेड ने बनाया। यह 5 डाइविंग सपोर्ट क्राफ़्ट में से दूसरा (2) है।' },
      },
      {
        question: { en: 'What type of hull does Diving Support Craft A21 have?', hi: 'डाइविंग सपोर्ट क्राफ़्ट A21 का ढाँचा किस प्रकार का है?' },
        options: { en: ['Monohull', 'Catamaran', 'Trimaran', 'Hovercraft'], hi: ['मोनोहल', 'कैटामरैन', 'ट्राइमरैन', 'होवरक्राफ़्ट'] },
        answer: 1,
        explanation: { en: 'A21 has a catamaran hull and weighs about 380 tonnes.', hi: 'A21 का ढाँचा कैटामरैन है और इसका वज़न लगभग 380 टन है।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-07-ongc-chairman',
    date: '2026-12-07',
    category: 'appointments',
    title: { en: 'Sunil Kumar takes charge as ONGC Chairman', hi: 'सुनील कुमार ने ONGC के अध्यक्ष का पद संभाला' },
    summary: {
      en: 'Sunil Kumar took charge as Chairman of Oil and Natural Gas Corporation (ONGC) on 7 December 2026. He is a petroleum engineer from ISM Dhanbad and joined ONGC in 1991.',
      hi: 'सुनील कुमार ने 7 दिसंबर 2026 को तेल एवं प्राकृतिक गैस निगम (ONGC) के अध्यक्ष का पद संभाला। वे ISM धनबाद से पढ़े पेट्रोलियम इंजीनियर हैं और 1991 में ONGC से जुड़े थे।',
    },
    source: pib(2346542, 2346561),
    questions: [
      {
        question: { en: 'Who took charge as Chairman of ONGC on 7 December 2026?', hi: '7 दिसंबर 2026 को ONGC के अध्यक्ष का पद किसने संभाला?' },
        options: { en: ['Abhishek Dev', 'Sunil Kumar', 'Jagannath Nayak', 'Deepak Kumar Goswami'], hi: ['अभिषेक देव', 'सुनील कुमार', 'जगन्नाथ नायक', 'दीपक कुमार गोस्वामी'] },
        answer: 1,
        explanation: { en: 'Sunil Kumar took charge as ONGC Chairman on 7 December 2026. He joined ONGC in 1991.', hi: 'सुनील कुमार ने 7 दिसंबर 2026 को ONGC के अध्यक्ष का पद संभाला। वे 1991 में ONGC से जुड़े थे।' },
      },
      {
        question: { en: 'From which institute did the new ONGC Chairman Sunil Kumar study petroleum engineering?', hi: 'ONGC के नए अध्यक्ष सुनील कुमार ने पेट्रोलियम इंजीनियरिंग किस संस्थान से पढ़ी?' },
        options: { en: ['IIT Bombay', 'ISM Dhanbad', 'IIT Kharagpur', 'NIT Rourkela'], hi: ['IIT बॉम्बे', 'ISM धनबाद', 'IIT खड़गपुर', 'NIT राउरकेला'] },
        answer: 1,
        explanation: { en: 'He is a petroleum engineer from ISM Dhanbad.', hi: 'वे ISM धनबाद से पढ़े पेट्रोलियम इंजीनियर हैं।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-07-swasthya-sangam',
    date: '2026-12-07',
    category: 'schemes',
    title: { en: '“Swasthya Sangam” launched to register allied and healthcare professionals', hi: 'सहबद्ध और स्वास्थ्य सेवा पेशेवरों के पंजीकरण के लिए “स्वास्थ्य संगम” शुरू' },
    summary: {
      en: 'Union Health Minister J.P. Nadda launched “Swasthya Sangam”, a digital system to register allied and healthcare professionals, at Kartavya Bhavan. It works under the National Commission for Allied and Healthcare Professions (NCAHP) Act, 2021, which covers 57 professions in 10 categories and more than 40 lakh professionals. It will start first in Gujarat, Karnataka and Himachal Pradesh.',
      hi: 'केंद्रीय स्वास्थ्य मंत्री जे.पी. नड्डा ने कर्तव्य भवन में “स्वास्थ्य संगम” शुरू किया, जो सहबद्ध और स्वास्थ्य सेवा पेशेवरों के पंजीकरण की डिजिटल प्रणाली है। यह राष्ट्रीय सहबद्ध और स्वास्थ्य सेवा पेशा आयोग (NCAHP) अधिनियम, 2021 के तहत काम करती है, जिसमें 10 श्रेणियों के 57 पेशे और 40 लाख से ज़्यादा पेशेवर आते हैं। यह सबसे पहले गुजरात, कर्नाटक और हिमाचल प्रदेश में शुरू होगी।',
    },
    source: pib(2346613, 2346727),
    questions: [
      {
        question: { en: '“Swasthya Sangam”, launched in December 2026, is a registration system for whom?', hi: 'दिसंबर 2026 में शुरू हुई “स्वास्थ्य संगम” किसके पंजीकरण की प्रणाली है?' },
        options: { en: ['Allopathic doctors', 'Allied and healthcare professionals', 'AYUSH practitioners', 'Private hospitals'], hi: ['एलोपैथिक डॉक्टर', 'सहबद्ध और स्वास्थ्य सेवा पेशेवर', 'आयुष चिकित्सक', 'निजी अस्पताल'] },
        answer: 1,
        explanation: { en: 'Swasthya Sangam registers allied and healthcare professionals under the NCAHP Act, 2021.', hi: 'स्वास्थ्य संगम NCAHP अधिनियम, 2021 के तहत सहबद्ध और स्वास्थ्य सेवा पेशेवरों का पंजीकरण करता है।' },
      },
      {
        question: { en: 'How many professions are covered under the NCAHP Act, 2021, as per the Swasthya Sangam release?', hi: 'स्वास्थ्य संगम की विज्ञप्ति के अनुसार NCAHP अधिनियम, 2021 में कितने पेशे आते हैं?' },
        options: { en: ['40', '57', '65', '10'], hi: ['40', '57', '65', '10'] },
        answer: 1,
        explanation: { en: 'The Act covers 57 professions in 10 categories, with more than 40 lakh professionals.', hi: 'अधिनियम में 10 श्रेणियों के 57 पेशे आते हैं, और 40 लाख से ज़्यादा पेशेवर हैं।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-07-asian-rowing-pune',
    date: '2026-12-07',
    category: 'sports',
    title: { en: 'India wins 15 medals at U-19 and U-23 Asian Rowing Championships in Pune', hi: 'पुणे में U-19 और U-23 एशियाई रोइंग चैंपियनशिप में भारत को 15 पदक' },
    summary: {
      en: 'The Army Rowing Node at CME Pune hosted the U-19 and U-23 Asian Rowing Championships from 1 to 7 December 2026. It was the first international rowing regatta in India in 21 years, with 17 nations taking part. India won 15 medals (2 gold, 7 silver and 6 bronze) and finished 5th.',
      hi: 'CME पुणे के आर्मी रोइंग नोड ने 1 से 7 दिसंबर 2026 तक U-19 और U-23 एशियाई रोइंग चैंपियनशिप की मेज़बानी की। यह 21 वर्षों में भारत में हुई पहली अंतर्राष्ट्रीय रोइंग प्रतियोगिता थी, जिसमें 17 देशों ने भाग लिया। भारत ने 15 पदक (2 स्वर्ण, 7 रजत और 6 कांस्य) जीते और 5वें स्थान पर रहा।',
    },
    source: pib(2346724),
    questions: [
      {
        question: { en: 'Which city hosted the U-19 and U-23 Asian Rowing Championships in December 2026?', hi: 'दिसंबर 2026 में U-19 और U-23 एशियाई रोइंग चैंपियनशिप किस शहर में हुई?' },
        options: { en: ['Pune', 'Hyderabad', 'Bhopal', 'Kolkata'], hi: ['पुणे', 'हैदराबाद', 'भोपाल', 'कोलकाता'] },
        answer: 0,
        explanation: { en: 'It was held at the Army Rowing Node, CME Pune, the first international rowing regatta in India in 21 years.', hi: 'यह CME पुणे के आर्मी रोइंग नोड में हुई। यह 21 वर्षों में भारत में पहली अंतर्राष्ट्रीय रोइंग प्रतियोगिता थी।' },
      },
      {
        question: { en: 'How many medals did India win at the U-19 and U-23 Asian Rowing Championships 2026?', hi: 'U-19 और U-23 एशियाई रोइंग चैंपियनशिप 2026 में भारत ने कितने पदक जीते?' },
        options: { en: ['10', '12', '15', '17'], hi: ['10', '12', '15', '17'] },
        answer: 2,
        explanation: { en: 'India won 15 medals: 2 gold, 7 silver and 6 bronze, and finished 5th.', hi: 'भारत ने 15 पदक जीते: 2 स्वर्ण, 7 रजत और 6 कांस्य, और 5वें स्थान पर रहा।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-07-rdi-fund',
    date: '2026-12-07',
    category: 'science',
    title: { en: 'Rs 1 lakh crore RDI Fund: money flowing through TDB and BIRAC', hi: '₹1 लाख करोड़ का RDI कोष: TDB और BIRAC के ज़रिए राशि' },
    summary: {
      en: 'Science and Technology Minister Dr Jitendra Singh said that under the Rs 1 lakh crore Research, Development and Innovation (RDI) Fund, Rs 2,000 crore was earlier rolled out through the Technology Development Board (TDB). Another Rs 1,000 crore was recently made available through the Biotechnology Industry Research Assistance Council (BIRAC). He spoke at a global summit on technology, innovation and intellectual property.',
      hi: 'विज्ञान और प्रौद्योगिकी मंत्री डॉ. जितेंद्र सिंह ने बताया कि ₹1 लाख करोड़ के अनुसंधान, विकास और नवाचार (RDI) कोष के तहत पहले ₹2,000 करोड़ प्रौद्योगिकी विकास बोर्ड (TDB) के ज़रिए दिए गए। हाल में ₹1,000 करोड़ और जैव प्रौद्योगिकी उद्योग अनुसंधान सहायता परिषद (BIRAC) के ज़रिए उपलब्ध कराए गए। वे प्रौद्योगिकी, नवाचार और बौद्धिक संपदा पर एक वैश्विक शिखर सम्मेलन में बोल रहे थे।',
    },
    source: pib(2346647, 2346723),
    questions: [
      {
        question: { en: 'What is the total size of India’s Research, Development and Innovation (RDI) Fund?', hi: 'भारत के अनुसंधान, विकास और नवाचार (RDI) कोष का कुल आकार कितना है?' },
        options: { en: ['Rs 10,000 crore', 'Rs 50,000 crore', 'Rs 1 lakh crore', 'Rs 2 lakh crore'], hi: ['₹10,000 करोड़', '₹50,000 करोड़', '₹1 लाख करोड़', '₹2 लाख करोड़'] },
        answer: 2,
        explanation: { en: 'The RDI Fund is Rs 1 lakh crore. Rs 2,000 crore went through TDB and Rs 1,000 crore through BIRAC.', hi: 'RDI कोष ₹1 लाख करोड़ का है। ₹2,000 करोड़ TDB के ज़रिए और ₹1,000 करोड़ BIRAC के ज़रिए दिए गए।' },
      },
      {
        question: { en: 'Through which body was Rs 1,000 crore of the RDI Fund recently made available?', hi: 'RDI कोष के ₹1,000 करोड़ हाल में किस संस्था के ज़रिए उपलब्ध कराए गए?' },
        options: { en: ['Technology Development Board (TDB)', 'Biotechnology Industry Research Assistance Council (BIRAC)', 'NITI Aayog', 'NABARD'], hi: ['प्रौद्योगिकी विकास बोर्ड (TDB)', 'जैव प्रौद्योगिकी उद्योग अनुसंधान सहायता परिषद (BIRAC)', 'नीति आयोग', 'नाबार्ड'] },
        answer: 1,
        explanation: { en: 'Rs 1,000 crore was made available through BIRAC, after Rs 2,000 crore earlier through TDB.', hi: 'पहले ₹2,000 करोड़ TDB के ज़रिए दिए गए, फिर ₹1,000 करोड़ BIRAC के ज़रिए उपलब्ध कराए गए।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-07-india-biennale',
    date: '2026-12-07',
    category: 'days',
    title: { en: 'Prime Minister opens The India Biennale’26 at Purana Qila', hi: 'प्रधानमंत्री ने पुराना क़िला में द इंडिया बिएनाले’26 का उद्घाटन किया' },
    summary: {
      en: 'The Prime Minister inaugurated The India Biennale’26 at Purana Qila, New Delhi. The art event runs for 108 days at more than 20 venues, with the theme “Tat Tvam Asi” (You Are That). The release also noted that India won the Visitors Lion award at the Venice Art Biennale this year.',
      hi: 'प्रधानमंत्री ने नई दिल्ली के पुराना क़िला में द इंडिया बिएनाले’26 का उद्घाटन किया। यह कला आयोजन 20 से ज़्यादा स्थानों पर 108 दिन चलेगा, और इसकी थीम “तत् त्वम् असि” (तुम वही हो) है। विज्ञप्ति में यह भी बताया गया कि भारत ने इस वर्ष वेनिस आर्ट बिएनाले में विज़िटर्स लायन पुरस्कार जीता।',
    },
    source: pib(2346802, 2346839),
    questions: [
      {
        question: { en: 'What is the theme of The India Biennale’26?', hi: 'द इंडिया बिएनाले’26 की थीम क्या है?' },
        options: { en: ['Vasudhaiva Kutumbakam', 'Tat Tvam Asi', 'Satyameva Jayate', 'Sarve Bhavantu Sukhinah'], hi: ['वसुधैव कुटुंबकम्', 'तत् त्वम् असि', 'सत्यमेव जयते', 'सर्वे भवन्तु सुखिनः'] },
        answer: 1,
        explanation: { en: 'The theme is “Tat Tvam Asi”, which means “You Are That”.', hi: 'थीम “तत् त्वम् असि” है, जिसका अर्थ है “तुम वही हो”।' },
      },
      {
        question: { en: 'Where did the Prime Minister inaugurate The India Biennale’26?', hi: 'प्रधानमंत्री ने द इंडिया बिएनाले’26 का उद्घाटन कहाँ किया?' },
        options: { en: ['Red Fort', 'Purana Qila', 'Bharat Mandapam', 'Humayun’s Tomb'], hi: ['लाल क़िला', 'पुराना क़िला', 'भारत मंडपम', 'हुमायूँ का मक़बरा'] },
        answer: 1,
        explanation: { en: 'It was inaugurated at Purana Qila, New Delhi, and runs for 108 days.', hi: 'इसका उद्घाटन नई दिल्ली के पुराना क़िला में हुआ और यह 108 दिन चलेगा।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-09-sagarmala-2',
    date: '2026-12-09',
    category: 'schemes',
    title: { en: 'Cabinet approves Sagarmala 2.0 with Rs 8,872.85 crore', hi: '₹8,872.85 करोड़ के साथ सागरमाला 2.0 को कैबिनेट की मंज़ूरी' },
    summary: {
      en: 'The Union Cabinet approved Sagarmala 2.0 with an outlay of Rs 8,872.85 crore for 10 years, from 2026-27 to 2035-36. It has 5 pillars, including port-led development and island development, and funds up to 50% of a project’s cost (up to 100% for island projects). It aims to add about 160 MTPA of port capacity and set up a Maritime Research Institute at the National Maritime Heritage Complex, Lothal.',
      hi: 'केंद्रीय मंत्रिमंडल ने 2026-27 से 2035-36 तक 10 वर्षों के लिए ₹8,872.85 करोड़ के परिव्यय वाली सागरमाला 2.0 को मंज़ूरी दी। इसके 5 स्तंभ हैं, जिनमें बंदरगाह आधारित विकास और द्वीप विकास शामिल हैं, और यह किसी परियोजना की लागत का 50% तक (द्वीप परियोजनाओं में 100% तक) पैसा देती है। इसका लक्ष्य लगभग 160 MTPA बंदरगाह क्षमता जोड़ना और लोथल के राष्ट्रीय समुद्री विरासत परिसर में समुद्री अनुसंधान संस्थान बनाना है।',
    },
    source: pib(2347430, 2347515),
    questions: [
      {
        question: { en: 'What is the outlay of Sagarmala 2.0, approved in December 2026?', hi: 'दिसंबर 2026 में मंज़ूर सागरमाला 2.0 का परिव्यय कितना है?' },
        options: { en: ['Rs 5,000 crore', 'Rs 8,872.85 crore', 'Rs 11,000 crore', 'Rs 30,000 crore'], hi: ['₹5,000 करोड़', '₹8,872.85 करोड़', '₹11,000 करोड़', '₹30,000 करोड़'] },
        answer: 1,
        explanation: { en: 'Sagarmala 2.0 has an outlay of Rs 8,872.85 crore for 10 years, from 2026-27 to 2035-36.', hi: 'सागरमाला 2.0 का परिव्यय 2026-27 से 2035-36 तक 10 वर्षों के लिए ₹8,872.85 करोड़ है।' },
      },
      {
        question: { en: 'Under Sagarmala 2.0, a Maritime Research Institute will be set up at the National Maritime Heritage Complex in which place?', hi: 'सागरमाला 2.0 के तहत समुद्री अनुसंधान संस्थान किस जगह के राष्ट्रीय समुद्री विरासत परिसर में बनेगा?' },
        options: { en: ['Lothal', 'Dholavira', 'Kochi', 'Paradip'], hi: ['लोथल', 'धोलावीरा', 'कोच्चि', 'पारादीप'] },
        answer: 0,
        explanation: { en: 'The Maritime Research Institute will be at the National Maritime Heritage Complex, Lothal.', hi: 'समुद्री अनुसंधान संस्थान लोथल के राष्ट्रीय समुद्री विरासत परिसर में बनेगा।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-09-khelo-india-youth-games',
    date: '2026-12-09',
    category: 'sports',
    title: { en: '8th Khelo India Youth Games to be held in Telangana', hi: '8वें खेलो इंडिया यूथ गेम्स तेलंगाना में होंगे' },
    summary: {
      en: 'The 8th Khelo India Youth Games are being held in Telangana from 11 to 22 December 2026, opening at LB Stadium, Hyderabad, with 6 host cities. About 5,914 athletes take part in 29 sports, including 2 demonstration sports: sailing and Karra Samu, Telangana’s traditional martial art. Softball is a competitive sport at the Games for the first time.',
      hi: '8वें खेलो इंडिया यूथ गेम्स 11 से 22 दिसंबर 2026 तक तेलंगाना में हो रहे हैं, जिनका उद्घाटन हैदराबाद के LB स्टेडियम में होगा और 6 मेज़बान शहर हैं। लगभग 5,914 खिलाड़ी 29 खेलों में भाग ले रहे हैं, जिनमें 2 प्रदर्शन खेल हैं: सेलिंग और तेलंगाना की पारंपरिक मार्शल आर्ट करा सामू। सॉफ़्टबॉल पहली बार इन खेलों में प्रतियोगी खेल के रूप में है।',
    },
    source: pib(2347383, 2347414),
    questions: [
      {
        question: { en: 'Which state is hosting the 8th Khelo India Youth Games in December 2026?', hi: 'दिसंबर 2026 में 8वें खेलो इंडिया यूथ गेम्स की मेज़बानी कौन-सा राज्य कर रहा है?' },
        options: { en: ['Bihar', 'Telangana', 'Tamil Nadu', 'Madhya Pradesh'], hi: ['बिहार', 'तेलंगाना', 'तमिलनाडु', 'मध्य प्रदेश'] },
        answer: 1,
        explanation: { en: 'Telangana hosts the 8th Khelo India Youth Games from 11 to 22 December 2026, in 6 host cities.', hi: 'तेलंगाना 11 से 22 दिसंबर 2026 तक 6 मेज़बान शहरों में 8वें खेलो इंडिया यूथ गेम्स की मेज़बानी कर रहा है।' },
      },
      {
        question: { en: 'Karra Samu, a demonstration sport at the 8th Khelo India Youth Games, is a traditional martial art of which state?', hi: '8वें खेलो इंडिया यूथ गेम्स का प्रदर्शन खेल करा सामू किस राज्य की पारंपरिक मार्शल आर्ट है?' },
        options: { en: ['Kerala', 'Manipur', 'Telangana', 'Punjab'], hi: ['केरल', 'मणिपुर', 'तेलंगाना', 'पंजाब'] },
        answer: 2,
        explanation: { en: 'Karra Samu is Telangana’s traditional martial art. Sailing is the other demonstration sport.', hi: 'करा सामू तेलंगाना की पारंपरिक मार्शल आर्ट है। दूसरा प्रदर्शन खेल सेलिंग है।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-09-doner-schemes',
    date: '2026-12-09',
    category: 'schemes',
    title: { en: 'Cabinet continues North East schemes with Rs 30,000 crore', hi: 'पूर्वोत्तर की योजनाएँ ₹30,000 करोड़ के साथ जारी रखने को कैबिनेट की मंज़ूरी' },
    summary: {
      en: 'The Union Cabinet approved the continuation of the schemes of the Ministry of Development of North Eastern Region (DoNER) from 2026-27 to 2030-31, with a total of Rs 30,000 crore. PM-DevINE, NESIDS (Roads) and NESIDS-OTRI are merged into PM-DevINE 2.0, fully funded by the Centre and covering all 8 North Eastern states.',
      hi: 'केंद्रीय मंत्रिमंडल ने पूर्वोत्तर क्षेत्र विकास मंत्रालय (DoNER) की योजनाओं को 2026-27 से 2030-31 तक कुल ₹30,000 करोड़ के साथ जारी रखने को मंज़ूरी दी। PM-DevINE, NESIDS (सड़कें) और NESIDS-OTRI को मिलाकर PM-DevINE 2.0 बनाया गया है, जिसका पूरा पैसा केंद्र देगा और जो पूर्वोत्तर के सभी 8 राज्यों में लागू होगी।',
    },
    source: pib(2347422, 2347482),
    questions: [
      {
        question: { en: 'What is the total outlay for continuing the DoNER Ministry’s schemes from 2026-27 to 2030-31?', hi: '2026-27 से 2030-31 तक DoNER मंत्रालय की योजनाएँ जारी रखने का कुल परिव्यय कितना है?' },
        options: { en: ['Rs 8,872.85 crore', 'Rs 11,000 crore', 'Rs 30,000 crore', 'Rs 1 lakh crore'], hi: ['₹8,872.85 करोड़', '₹11,000 करोड़', '₹30,000 करोड़', '₹1 लाख करोड़'] },
        answer: 2,
        explanation: { en: 'The DoNER schemes continue from 2026-27 to 2030-31 with a total of Rs 30,000 crore.', hi: 'DoNER की योजनाएँ 2026-27 से 2030-31 तक कुल ₹30,000 करोड़ के साथ जारी रहेंगी।' },
      },
      {
        question: { en: 'Into which scheme were PM-DevINE, NESIDS (Roads) and NESIDS-OTRI merged?', hi: 'PM-DevINE, NESIDS (सड़कें) और NESIDS-OTRI को मिलाकर कौन-सी योजना बनाई गई?' },
        options: { en: ['NESIDS 2.0', 'PM-DevINE 2.0', 'PM Gati Shakti North East', 'Act East Fund'], hi: ['NESIDS 2.0', 'PM-DevINE 2.0', 'पीएम गति शक्ति पूर्वोत्तर', 'एक्ट ईस्ट कोष'] },
        answer: 1,
        explanation: { en: 'The three schemes were merged into PM-DevINE 2.0, fully funded by the Centre.', hi: 'तीनों योजनाओं को मिलाकर PM-DevINE 2.0 बनाई गई, जिसका पूरा पैसा केंद्र देगा।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-11-india-czech',
    date: '2026-12-11',
    category: 'international',
    title: { en: 'India and the Czech Republic raise ties to a Strategic Partnership', hi: 'भारत और चेक गणराज्य के संबंध रणनीतिक साझेदारी तक बढ़े' },
    summary: {
      en: 'Prime Minister Narendra Modi met Czech Prime Minister Andrej Babiš in Prague on 10 December 2026, and the two countries raised their ties to a Strategic Partnership. India will be the Partner Country at the 2027 International Engineering Fair in Brno.',
      hi: 'प्रधानमंत्री नरेंद्र मोदी ने 10 दिसंबर 2026 को प्राग में चेक प्रधानमंत्री आंद्रेई बाबिश से मुलाकात की, और दोनों देशों ने अपने संबंधों को रणनीतिक साझेदारी तक बढ़ाया। भारत 2027 में ब्रनो के अंतर्राष्ट्रीय इंजीनियरिंग मेले में साझेदार देश होगा।',
    },
    source: pib(2348115, 2348128),
    questions: [
      {
        question: { en: 'India will be the Partner Country at the 2027 International Engineering Fair held in which city?', hi: 'भारत 2027 में किस शहर के अंतर्राष्ट्रीय इंजीनियरिंग मेले में साझेदार देश होगा?' },
        options: { en: ['Prague', 'Brno', 'Hannover', 'Vienna'], hi: ['प्राग', 'ब्रनो', 'हनोवर', 'वियना'] },
        answer: 1,
        explanation: { en: 'India will be the Partner Country at the 2027 International Engineering Fair in Brno, Czech Republic.', hi: 'भारत 2027 में चेक गणराज्य के ब्रनो में अंतर्राष्ट्रीय इंजीनियरिंग मेले में साझेदार देश होगा।' },
      },
      {
        question: { en: 'Who was the Czech Prime Minister that met Prime Minister Modi in Prague on 10 December 2026?', hi: '10 दिसंबर 2026 को प्राग में प्रधानमंत्री मोदी से मिलने वाले चेक प्रधानमंत्री कौन थे?' },
        options: { en: ['Petr Fiala', 'Andrej Babiš', 'Petr Pavel', 'Bart De Wever'], hi: ['पेत्र फ़ियाला', 'आंद्रेई बाबिश', 'पेत्र पावेल', 'बार्ट डे वेवर'] },
        answer: 1,
        explanation: { en: 'Prime Minister Modi met Czech Prime Minister Andrej Babiš, and ties were raised to a Strategic Partnership.', hi: 'प्रधानमंत्री मोदी ने चेक प्रधानमंत्री आंद्रेई बाबिश से मुलाकात की, और संबंध रणनीतिक साझेदारी तक बढ़ाए गए।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-11-india-kenya-jdcc',
    date: '2026-12-11',
    category: 'defence',
    title: { en: '5th India-Kenya Joint Defence Cooperation Committee meets in New Delhi', hi: 'नई दिल्ली में भारत-केन्या संयुक्त रक्षा सहयोग समिति की 5वीं बैठक' },
    summary: {
      en: 'The 5th meeting of the India-Kenya Joint Defence Cooperation Committee was held in New Delhi on 10 and 11 December 2026. The committee works under the defence cooperation MoU the two countries signed in July 2016.',
      hi: 'भारत-केन्या संयुक्त रक्षा सहयोग समिति की 5वीं बैठक 10 और 11 दिसंबर 2026 को नई दिल्ली में हुई। यह समिति दोनों देशों के बीच जुलाई 2016 में हुए रक्षा सहयोग समझौता ज्ञापन (MoU) के तहत काम करती है।',
    },
    source: pib(2348471, 2348500),
    questions: [
      {
        question: { en: 'The 5th Joint Defence Cooperation Committee meeting in New Delhi in December 2026 was between India and which country?', hi: 'दिसंबर 2026 में नई दिल्ली में संयुक्त रक्षा सहयोग समिति की 5वीं बैठक भारत और किस देश के बीच हुई?' },
        options: { en: ['Kenya', 'Tanzania', 'Nigeria', 'Ethiopia'], hi: ['केन्या', 'तंज़ानिया', 'नाइजीरिया', 'इथियोपिया'] },
        answer: 0,
        explanation: { en: 'It was the 5th India-Kenya Joint Defence Cooperation Committee, held on 10 and 11 December 2026.', hi: 'यह भारत-केन्या संयुक्त रक्षा सहयोग समिति की 5वीं बैठक थी, जो 10 और 11 दिसंबर 2026 को हुई।' },
      },
      {
        question: { en: 'In which year did India and Kenya sign their defence cooperation MoU?', hi: 'भारत और केन्या ने रक्षा सहयोग समझौता ज्ञापन किस वर्ष किया?' },
        options: { en: ['2010', '2016', '2018', '2022'], hi: ['2010', '2016', '2018', '2022'] },
        answer: 1,
        explanation: { en: 'The defence cooperation MoU was signed in July 2016.', hi: 'रक्षा सहयोग समझौता ज्ञापन जुलाई 2016 में हुआ था।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-11-shilp-guru-awards',
    date: '2026-12-11',
    category: 'awards',
    title: { en: 'President presents Shilp Guru and National Handicrafts Awards 2025', hi: 'राष्ट्रपति ने शिल्प गुरु और राष्ट्रीय हस्तशिल्प पुरस्कार 2025 दिए' },
    summary: {
      en: 'President Droupadi Murmu presented the Shilp Guru and National Handicrafts Awards 2025 to 27 artisans, 8 of them women, during National Handicrafts Week. The Shilp Guru award is the highest recognition in the handicrafts sector.',
      hi: 'राष्ट्रपति द्रौपदी मुर्मु ने राष्ट्रीय हस्तशिल्प सप्ताह के दौरान 27 कारीगरों को शिल्प गुरु और राष्ट्रीय हस्तशिल्प पुरस्कार 2025 दिए, जिनमें 8 महिलाएँ हैं। शिल्प गुरु पुरस्कार हस्तशिल्प क्षेत्र का सबसे बड़ा सम्मान है।',
    },
    source: pib(2348282),
    questions: [
      {
        question: { en: 'Which is the highest recognition in India’s handicrafts sector?', hi: 'भारत के हस्तशिल्प क्षेत्र का सबसे बड़ा सम्मान कौन-सा है?' },
        options: { en: ['Padma Shri', 'Shilp Guru', 'Sangeet Natak Akademi Award', 'Kalidas Samman'], hi: ['पद्म श्री', 'शिल्प गुरु', 'संगीत नाटक अकादमी पुरस्कार', 'कालिदास सम्मान'] },
        answer: 1,
        explanation: { en: 'The Shilp Guru award is the highest recognition in the handicrafts sector.', hi: 'शिल्प गुरु पुरस्कार हस्तशिल्प क्षेत्र का सबसे बड़ा सम्मान है।' },
      },
      {
        question: { en: 'How many artisans received the Shilp Guru and National Handicrafts Awards 2025?', hi: 'शिल्प गुरु और राष्ट्रीय हस्तशिल्प पुरस्कार 2025 कितने कारीगरों को मिले?' },
        options: { en: ['18', '27', '36', '52'], hi: ['18', '27', '36', '52'] },
        answer: 1,
        explanation: { en: 'The awards went to 27 artisans, 8 of them women.', hi: 'पुरस्कार 27 कारीगरों को मिले, जिनमें 8 महिलाएँ हैं।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-12-women-reservation-amendment',
    date: '2026-12-12',
    category: 'schemes',
    title: { en: 'Women’s reservation amendment becomes the Constitution (107th Amendment) Act, 2026', hi: 'महिला आरक्षण संशोधन संविधान (107वाँ संशोधन) अधिनियम, 2026 बना' },
    summary: {
      en: 'The Constitution (132nd Amendment) Bill, 2026 has become the Constitution (107th Amendment) Act, 2026 after the President’s assent. The Rajya Sabha passed it on 3 December 2026 by 177 votes to 65, a special majority under Article 368, and the ratification resolutions of 14 State Legislatures (half of 28) were received on 11 December. It allows one-third reservation for women, including SC and ST women, in the Lok Sabha and the State and UT assemblies, through a delimitation that raises the number of seats by 50%.',
      hi: 'संविधान (132वाँ संशोधन) विधेयक, 2026 राष्ट्रपति की स्वीकृति के बाद संविधान (107वाँ संशोधन) अधिनियम, 2026 बन गया है। राज्यसभा ने इसे 3 दिसंबर 2026 को 177 के मुकाबले 65 वोटों से, अनुच्छेद 368 के तहत विशेष बहुमत से पारित किया, और 11 दिसंबर को 14 राज्य विधानमंडलों (28 का आधा) के अनुसमर्थन प्रस्ताव मिल गए। इससे लोकसभा और राज्य व केंद्र शासित प्रदेश विधानसभाओं में SC और ST महिलाओं सहित महिलाओं को एक-तिहाई आरक्षण मिलेगा, ऐसे परिसीमन के ज़रिए जिसमें सीटों की संख्या 50% बढ़ेगी।',
    },
    source: pib(2348852),
    questions: [
      {
        question: { en: 'Under which Article of the Constitution did the Rajya Sabha pass the women’s reservation amendment by special majority in December 2026?', hi: 'दिसंबर 2026 में राज्यसभा ने महिला आरक्षण संशोधन को संविधान के किस अनुच्छेद के तहत विशेष बहुमत से पारित किया?' },
        options: { en: ['Article 356', 'Article 360', 'Article 368', 'Article 370'], hi: ['अनुच्छेद 356', 'अनुच्छेद 360', 'अनुच्छेद 368', 'अनुच्छेद 370'] },
        answer: 2,
        explanation: { en: 'It was passed on 3 December 2026 by 177 votes to 65, a special majority under Article 368.', hi: 'इसे 3 दिसंबर 2026 को 177 के मुकाबले 65 वोटों से, अनुच्छेद 368 के तहत विशेष बहुमत से पारित किया गया।' },
      },
      {
        question: { en: 'What share of seats does the Constitution (107th Amendment) Act, 2026 reserve for women in the Lok Sabha and assemblies?', hi: 'संविधान (107वाँ संशोधन) अधिनियम, 2026 लोकसभा और विधानसभाओं में महिलाओं के लिए कितनी सीटें आरक्षित करता है?' },
        options: { en: ['One-fourth', 'One-third', 'One-half', 'One-fifth'], hi: ['एक-चौथाई', 'एक-तिहाई', 'आधी', 'पाँचवाँ हिस्सा'] },
        answer: 1,
        explanation: { en: 'It allows one-third reservation for women, including SC and ST women, through a delimitation that raises seats by 50%.', hi: 'इससे SC और ST महिलाओं सहित महिलाओं को एक-तिहाई आरक्षण मिलेगा, ऐसे परिसीमन के ज़रिए जिसमें सीटें 50% बढ़ेंगी।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-14-cpi-november',
    date: '2026-12-14',
    category: 'economy',
    title: { en: 'Retail inflation at 6.17% in November 2026', hi: 'नवंबर 2026 में खुदरा महंगाई 6.17%' },
    summary: {
      en: 'Retail inflation, based on the Consumer Price Index (base 2024=100), was 6.17% in November 2026, up from 6.09% in October. Rural inflation was 6.74% and urban inflation 5.46%. Food inflation, based on the Consumer Food Price Index, was 9.04%.',
      hi: 'उपभोक्ता मूल्य सूचकांक (आधार 2024=100) पर आधारित खुदरा महंगाई नवंबर 2026 में 6.17% रही, जो अक्टूबर में 6.09% थी। ग्रामीण महंगाई 6.74% और शहरी महंगाई 5.46% रही। उपभोक्ता खाद्य मूल्य सूचकांक पर आधारित खाद्य महंगाई 9.04% रही।',
    },
    source: pib(2349348, 2349521),
    questions: [
      {
        question: { en: 'What was India’s all-India retail (CPI) inflation in November 2026?', hi: 'नवंबर 2026 में भारत की अखिल भारतीय खुदरा (CPI) महंगाई कितनी थी?' },
        options: { en: ['5.46%', '6.09%', '6.17%', '9.04%'], hi: ['5.46%', '6.09%', '6.17%', '9.04%'] },
        answer: 2,
        explanation: { en: 'All-India CPI inflation was 6.17% in November 2026. It was 6.09% in October, and food inflation was 9.04% in November.', hi: 'नवंबर 2026 में अखिल भारतीय CPI महंगाई 6.17% थी। अक्टूबर में यह 6.09% थी, और नवंबर में खाद्य महंगाई 9.04% थी।' },
      },
      {
        question: { en: 'What is the base year of the Consumer Price Index used for the November 2026 figures?', hi: 'नवंबर 2026 के आँकड़ों में उपभोक्ता मूल्य सूचकांक का आधार वर्ष क्या है?' },
        options: { en: ['2012=100', '2015=100', '2020=100', '2024=100'], hi: ['2012=100', '2015=100', '2020=100', '2024=100'] },
        answer: 3,
        explanation: { en: 'The November 2026 CPI figures use the base 2024=100.', hi: 'नवंबर 2026 के CPI आँकड़े आधार 2024=100 पर हैं।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-14-wpi-november',
    date: '2026-12-14',
    category: 'economy',
    title: { en: 'Wholesale inflation eases to 11.92% in November 2026', hi: 'नवंबर 2026 में थोक महंगाई घटकर 11.92%' },
    summary: {
      en: 'Annual inflation based on the Wholesale Price Index (WPI, base year 2022-23) eased to 11.92% in November 2026 from 12.29% in October. The figure is a provisional estimate.',
      hi: 'थोक मूल्य सूचकांक (WPI, आधार वर्ष 2022-23) पर आधारित वार्षिक महंगाई नवंबर 2026 में घटकर 11.92% हो गई, जो अक्टूबर में 12.29% थी। यह आँकड़ा अनंतिम अनुमान है।',
    },
    source: pib(2349238),
    questions: [
      {
        question: { en: 'What was India’s annual WPI inflation in November 2026?', hi: 'नवंबर 2026 में भारत की वार्षिक WPI महंगाई कितनी थी?' },
        options: { en: ['6.17%', '9.04%', '11.92%', '12.29%'], hi: ['6.17%', '9.04%', '11.92%', '12.29%'] },
        answer: 2,
        explanation: { en: 'WPI inflation was 11.92% in November 2026, down from 12.29% in October.', hi: 'नवंबर 2026 में WPI महंगाई 11.92% थी, जो अक्टूबर में 12.29% थी।' },
      },
      {
        question: { en: 'What is the base year of the Wholesale Price Index used for the November 2026 figures?', hi: 'नवंबर 2026 के आँकड़ों में थोक मूल्य सूचकांक का आधार वर्ष क्या है?' },
        options: { en: ['2004-05', '2011-12', '2022-23', '2024-25'], hi: ['2004-05', '2011-12', '2022-23', '2024-25'] },
        answer: 2,
        explanation: { en: 'The WPI figures use the base year 2022-23.', hi: 'WPI के आँकड़े आधार वर्ष 2022-23 पर हैं।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-14-energy-conservation-day',
    date: '2026-12-14',
    category: 'days',
    title: { en: 'National Energy Conservation Day: Vice-President gives national awards', hi: 'राष्ट्रीय ऊर्जा संरक्षण दिवस: उपराष्ट्रपति ने राष्ट्रीय पुरस्कार दिए' },
    summary: {
      en: 'On National Energy Conservation Day, 14 December 2026, Vice-President C.P. Radhakrishnan presented the National Energy Conservation Awards at Vigyan Bhawan, New Delhi. The release credited the work of the Bureau of Energy Efficiency (BEE). India’s electricity generation rose from about 1,000 billion units in 2013-14 to more than 1,800 billion units in 2025-26.',
      hi: 'राष्ट्रीय ऊर्जा संरक्षण दिवस, 14 दिसंबर 2026, को उपराष्ट्रपति सी.पी. राधाकृष्णन ने नई दिल्ली के विज्ञान भवन में राष्ट्रीय ऊर्जा संरक्षण पुरस्कार दिए। विज्ञप्ति में ऊर्जा दक्षता ब्यूरो (BEE) के काम की सराहना की गई। भारत का बिजली उत्पादन 2013-14 के लगभग 1,000 अरब यूनिट से बढ़कर 2025-26 में 1,800 अरब यूनिट से ज़्यादा हो गया।',
    },
    source: pib(2349460, 2349530),
    questions: [
      {
        question: { en: 'National Energy Conservation Day is observed on which date?', hi: 'राष्ट्रीय ऊर्जा संरक्षण दिवस किस तारीख को मनाया जाता है?' },
        options: { en: ['5 June', '14 December', '22 April', '11 May'], hi: ['5 जून', '14 दिसंबर', '22 अप्रैल', '11 मई'] },
        answer: 1,
        explanation: { en: 'National Energy Conservation Day is on 14 December. The national awards were given on this day in 2026.', hi: 'राष्ट्रीय ऊर्जा संरक्षण दिवस 14 दिसंबर को है। 2026 में इसी दिन राष्ट्रीय पुरस्कार दिए गए।' },
      },
      {
        question: { en: 'Who presented the National Energy Conservation Awards on 14 December 2026?', hi: '14 दिसंबर 2026 को राष्ट्रीय ऊर्जा संरक्षण पुरस्कार किसने दिए?' },
        options: { en: ['President Droupadi Murmu', 'Vice-President C.P. Radhakrishnan', 'Prime Minister Narendra Modi', 'Lok Sabha Speaker Om Birla'], hi: ['राष्ट्रपति द्रौपदी मुर्मु', 'उपराष्ट्रपति सी.पी. राधाकृष्णन', 'प्रधानमंत्री नरेंद्र मोदी', 'लोकसभा अध्यक्ष ओम बिरला'] },
        answer: 1,
        explanation: { en: 'Vice-President C.P. Radhakrishnan presented the awards at Vigyan Bhawan, New Delhi.', hi: 'उपराष्ट्रपति सी.पी. राधाकृष्णन ने नई दिल्ली के विज्ञान भवन में पुरस्कार दिए।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-15-india-us-trade',
    date: '2026-12-15',
    category: 'international',
    title: { en: 'India and the US substantially conclude an interim trade agreement', hi: 'भारत और अमेरिका ने अंतरिम व्यापार समझौते पर बातचीत लगभग पूरी की' },
    summary: {
      en: 'India and the United States announced the substantial conclusion of an Interim Bilateral Trade Agreement, aiming at USD 500 billion of two-way trade by 2030. The US is India’s largest trading partner, with USD 149 billion of merchandise trade in 2025. Sensitive sectors such as dairy are protected, and the agreement still has to be signed.',
      hi: 'भारत और अमेरिका ने अंतरिम द्विपक्षीय व्यापार समझौते पर बातचीत लगभग पूरी होने की घोषणा की, जिसका लक्ष्य 2030 तक 500 अरब अमेरिकी डॉलर का आपसी व्यापार है। अमेरिका भारत का सबसे बड़ा व्यापार साझेदार है, जिसके साथ 2025 में 149 अरब अमेरिकी डॉलर का वस्तु व्यापार हुआ। डेयरी जैसे संवेदनशील क्षेत्र सुरक्षित रखे गए हैं, और समझौते पर अभी हस्ताक्षर होने बाकी हैं।',
    },
    source: pib(2349658, 2349681),
    questions: [
      {
        question: { en: 'What is the target for India-US two-way trade by 2030?', hi: '2030 तक भारत-अमेरिका आपसी व्यापार का लक्ष्य कितना है?' },
        options: { en: ['USD 149 billion', 'USD 250 billion', 'USD 500 billion', 'USD 1,000 billion'], hi: ['149 अरब अमेरिकी डॉलर', '250 अरब अमेरिकी डॉलर', '500 अरब अमेरिकी डॉलर', '1,000 अरब अमेरिकी डॉलर'] },
        answer: 2,
        explanation: { en: 'The goal is USD 500 billion of two-way trade by 2030. Merchandise trade was USD 149 billion in 2025.', hi: 'लक्ष्य 2030 तक 500 अरब अमेरिकी डॉलर का आपसी व्यापार है। 2025 में वस्तु व्यापार 149 अरब अमेरिकी डॉलर था।' },
      },
      {
        question: { en: 'Which country is India’s largest trading partner, as per the December 2026 release on the interim trade agreement?', hi: 'अंतरिम व्यापार समझौते पर दिसंबर 2026 की विज्ञप्ति के अनुसार भारत का सबसे बड़ा व्यापार साझेदार कौन-सा देश है?' },
        options: { en: ['China', 'United States', 'United Arab Emirates', 'Russia'], hi: ['चीन', 'अमेरिका', 'संयुक्त अरब अमीरात', 'रूस'] },
        answer: 1,
        explanation: { en: 'The release says the US is India’s largest trading partner, with USD 149 billion of merchandise trade in 2025.', hi: 'विज्ञप्ति के अनुसार अमेरिका भारत का सबसे बड़ा व्यापार साझेदार है, जिसके साथ 2025 में 149 अरब अमेरिकी डॉलर का वस्तु व्यापार हुआ।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-16-india-belgium',
    date: '2026-12-16',
    category: 'international',
    title: { en: 'India and Belgium raise ties to a Strategic Partnership', hi: 'भारत और बेल्जियम के संबंध रणनीतिक साझेदारी तक बढ़े' },
    summary: {
      en: 'During the Prime Minister’s visit to Belgium on 16 and 17 December 2026, India and Belgium raised their ties to a Strategic Partnership. Belgium joined the Coalition for Disaster Resilient Infrastructure (CDRI) and the Indo-Pacific Oceans Initiative (IPOI). The two countries will mark 80 years of diplomatic relations in 2027.',
      hi: '16 और 17 दिसंबर 2026 को प्रधानमंत्री की बेल्जियम यात्रा के दौरान भारत और बेल्जियम ने अपने संबंधों को रणनीतिक साझेदारी तक बढ़ाया। बेल्जियम आपदा रोधी अवसंरचना गठबंधन (CDRI) और हिंद-प्रशांत महासागर पहल (IPOI) में शामिल हुआ। दोनों देश 2027 में राजनयिक संबंधों के 80 वर्ष मनाएँगे।',
    },
    source: pib(2350578, 2350748),
    questions: [
      {
        question: { en: 'Which two initiatives did Belgium join, as per the India-Belgium Joint Statement of December 2026?', hi: 'दिसंबर 2026 के भारत-बेल्जियम संयुक्त वक्तव्य के अनुसार बेल्जियम किन दो पहलों में शामिल हुआ?' },
        options: { en: ['ISA and CDRI', 'CDRI and IPOI', 'IPOI and Global Biofuels Alliance', 'ISA and Big Cat Alliance'], hi: ['ISA और CDRI', 'CDRI और IPOI', 'IPOI और वैश्विक जैव ईंधन गठबंधन', 'ISA और बिग कैट गठबंधन'] },
        answer: 1,
        explanation: { en: 'Belgium joined the Coalition for Disaster Resilient Infrastructure (CDRI) and the Indo-Pacific Oceans Initiative (IPOI).', hi: 'बेल्जियम आपदा रोधी अवसंरचना गठबंधन (CDRI) और हिंद-प्रशांत महासागर पहल (IPOI) में शामिल हुआ।' },
      },
      {
        question: { en: 'In which year will India and Belgium mark 80 years of diplomatic relations?', hi: 'भारत और बेल्जियम किस वर्ष राजनयिक संबंधों के 80 वर्ष मनाएँगे?' },
        options: { en: ['2026', '2027', '2028', '2030'], hi: ['2026', '2027', '2028', '2030'] },
        answer: 1,
        explanation: { en: 'The 80th anniversary of India-Belgium diplomatic relations falls in 2027.', hi: 'भारत-बेल्जियम राजनयिक संबंधों की 80वीं वर्षगांठ 2027 में है।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-16-ecofix-award',
    date: '2026-12-16',
    category: 'science',
    title: { en: 'CSIR-CRRI’s ECOFIX pothole mix wins National Project Excellence Award', hi: 'CSIR-CRRI के ECOFIX गड्ढा भरने के मिश्रण को राष्ट्रीय परियोजना उत्कृष्टता पुरस्कार' },
    summary: {
      en: 'CSIR-Central Road Research Institute (CRRI) won the National Project Excellence Award 2026 in the Innovation category for ECOFIX. ECOFIX is a ready-to-use pothole repair mix made from iron and steel slag; it is laid cold and traffic can return in 10 to 15 minutes. ISRO Chairman Dr V. Narayanan presented the award.',
      hi: 'CSIR-केंद्रीय सड़क अनुसंधान संस्थान (CRRI) ने ECOFIX के लिए नवाचार श्रेणी में राष्ट्रीय परियोजना उत्कृष्टता पुरस्कार 2026 जीता। ECOFIX लोहे और इस्पात के स्लैग से बना, तुरंत इस्तेमाल होने वाला गड्ढा भरने का मिश्रण है; इसे ठंडा ही बिछाया जाता है और 10 से 15 मिनट में यातायात फिर चल सकता है। ISRO अध्यक्ष डॉ. वी. नारायणन ने पुरस्कार दिया।',
    },
    source: pib(2350707, 2350741),
    questions: [
      {
        question: { en: 'ECOFIX, the pothole repair mix that won an award in December 2026, is made from what?', hi: 'दिसंबर 2026 में पुरस्कार जीतने वाला गड्ढा भरने का मिश्रण ECOFIX किससे बना है?' },
        options: { en: ['Fly ash', 'Iron and steel slag', 'Plastic waste', 'Rice husk'], hi: ['फ़्लाई ऐश', 'लोहे और इस्पात का स्लैग', 'प्लास्टिक कचरा', 'धान की भूसी'] },
        answer: 1,
        explanation: { en: 'ECOFIX is made from iron and steel slag. It is laid cold, and traffic can return in 10 to 15 minutes.', hi: 'ECOFIX लोहे और इस्पात के स्लैग से बना है। इसे ठंडा बिछाया जाता है, और 10 से 15 मिनट में यातायात फिर चल सकता है।' },
      },
      {
        question: { en: 'Which CSIR laboratory developed ECOFIX?', hi: 'ECOFIX किस CSIR प्रयोगशाला ने विकसित किया?' },
        options: { en: ['CSIR-Central Road Research Institute', 'CSIR-National Chemical Laboratory', 'CSIR-Central Scientific Instruments Organisation', 'CSIR-National Physical Laboratory'], hi: ['CSIR-केंद्रीय सड़क अनुसंधान संस्थान', 'CSIR-राष्ट्रीय रासायनिक प्रयोगशाला', 'CSIR-केंद्रीय वैज्ञानिक उपकरण संगठन', 'CSIR-राष्ट्रीय भौतिक प्रयोगशाला'] },
        answer: 0,
        explanation: { en: 'ECOFIX was developed by CSIR-Central Road Research Institute (CRRI).', hi: 'ECOFIX को CSIR-केंद्रीय सड़क अनुसंधान संस्थान (CRRI) ने विकसित किया।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-17-india-eu-fta',
    date: '2026-12-17',
    category: 'international',
    title: { en: 'India-EU Free Trade Agreement signed at Leaders’ Meeting in Brussels', hi: 'ब्रसेल्स में नेताओं की बैठक में भारत-EU मुक्त व्यापार समझौते पर हस्ताक्षर' },
    summary: {
      en: 'At the India-EU Leaders’ Meeting in Brussels on 16 December 2026, the India-EU Free Trade Agreement was signed. Negotiations had concluded in New Delhi on 27 January 2026. The agreement covers about 2 billion people and frees up over 96% of EU exports to India and over 99% of Indian exports to the EU; India’s association with the Horizon Europe research programme was also signed.',
      hi: '16 दिसंबर 2026 को ब्रसेल्स में भारत-EU नेताओं की बैठक में भारत-EU मुक्त व्यापार समझौते पर हस्ताक्षर हुए। बातचीत 27 जनवरी 2026 को नई दिल्ली में पूरी हुई थी। यह समझौता लगभग 2 अरब लोगों को जोड़ता है और भारत को होने वाले EU के 96% से ज़्यादा निर्यात और EU को होने वाले भारत के 99% से ज़्यादा निर्यात को आसान बनाता है; होराइज़न यूरोप अनुसंधान कार्यक्रम से भारत के जुड़ने पर भी हस्ताक्षर हुए।',
    },
    source: pib(2350736, 2350767),
    questions: [
      {
        question: { en: 'In which city was the India-EU Free Trade Agreement signed on 16 December 2026?', hi: '16 दिसंबर 2026 को भारत-EU मुक्त व्यापार समझौते पर किस शहर में हस्ताक्षर हुए?' },
        options: { en: ['New Delhi', 'Brussels', 'Strasbourg', 'Prague'], hi: ['नई दिल्ली', 'ब्रसेल्स', 'स्ट्रासबर्ग', 'प्राग'] },
        answer: 1,
        explanation: { en: 'It was signed at the India-EU Leaders’ Meeting in Brussels. Negotiations had concluded in New Delhi on 27 January 2026.', hi: 'इस पर ब्रसेल्स में भारत-EU नेताओं की बैठक में हस्ताक्षर हुए। बातचीत 27 जनवरी 2026 को नई दिल्ली में पूरी हुई थी।' },
      },
      {
        question: { en: 'About how many people does the India-EU Free Trade Agreement cover?', hi: 'भारत-EU मुक्त व्यापार समझौता लगभग कितने लोगों को जोड़ता है?' },
        options: { en: ['1 billion', '2 billion', '3 billion', '4 billion'], hi: ['1 अरब', '2 अरब', '3 अरब', '4 अरब'] },
        answer: 1,
        explanation: { en: 'The agreement covers about 2 billion people.', hi: 'यह समझौता लगभग 2 अरब लोगों को जोड़ता है।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-17-space-year-review',
    date: '2026-12-17',
    category: 'science',
    title: { en: 'Space year review: NVS-03 restores NavIC, Chandrayaan-3 wins Goddard award', hi: 'अंतरिक्ष वर्ष समीक्षा: NVS-03 से NavIC बहाल, चंद्रयान-3 को गोडार्ड पुरस्कार' },
    summary: {
      en: 'The Department of Space’s year-end review says NVS-03, launched on GSLV-F18 on 30 October 2026, became operational on 3 December and restored the NavIC navigation system with 4 satellites. EOS-05 was launched on GSLV-F17 on 4 September, and Skyroot’s Vikram-I rocket was launched on 18 July. Chandrayaan-3 received the 2026 Goddard Astronautics Award.',
      hi: 'अंतरिक्ष विभाग की वर्ष के अंत की समीक्षा के अनुसार 30 अक्टूबर 2026 को GSLV-F18 से छोड़ा गया NVS-03 3 दिसंबर को चालू हुआ और इससे 4 उपग्रहों के साथ NavIC नेविगेशन प्रणाली बहाल हुई। EOS-05 को 4 सितंबर को GSLV-F17 से छोड़ा गया, और स्काईरूट का विक्रम-I रॉकेट 18 जुलाई को छोड़ा गया। चंद्रयान-3 को 2026 का गोडार्ड एस्ट्रोनॉटिक्स पुरस्कार मिला।',
    },
    source: pib(2350944, 2351137),
    questions: [
      {
        question: { en: 'Which satellite, launched on 30 October 2026, restored India’s NavIC navigation system with 4 satellites?', hi: '30 अक्टूबर 2026 को छोड़े गए किस उपग्रह ने 4 उपग्रहों के साथ भारत की NavIC नेविगेशन प्रणाली बहाल की?' },
        options: { en: ['NVS-01', 'NVS-02', 'NVS-03', 'EOS-05'], hi: ['NVS-01', 'NVS-02', 'NVS-03', 'EOS-05'] },
        answer: 2,
        explanation: { en: 'NVS-03 was launched on GSLV-F18 on 30 October 2026 and became operational on 3 December.', hi: 'NVS-03 को 30 अक्टूबर 2026 को GSLV-F18 से छोड़ा गया और यह 3 दिसंबर को चालू हुआ।' },
      },
      {
        question: { en: 'On which launch vehicle was NVS-03 launched?', hi: 'NVS-03 को किस प्रक्षेपण यान से छोड़ा गया?' },
        options: { en: ['GSLV-F17', 'GSLV-F18', 'PSLV-C62', 'LVM3-M6'], hi: ['GSLV-F17', 'GSLV-F18', 'PSLV-C62', 'LVM3-M6'] },
        answer: 1,
        explanation: { en: 'NVS-03 flew on GSLV-F18. GSLV-F17 carried EOS-05 on 4 September 2026.', hi: 'NVS-03 को GSLV-F18 से छोड़ा गया। GSLV-F17 ने 4 सितंबर 2026 को EOS-05 को छोड़ा।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-17-youth-olympics-dakar',
    date: '2026-12-17',
    category: 'sports',
    title: { en: 'India wins 10 medals at the fourth Youth Olympic Games in Dakar', hi: 'डकार में चौथे यूथ ओलंपिक खेलों में भारत को 10 पदक' },
    summary: {
      en: 'India won 10 medals (2 gold, 3 silver and 5 bronze) at the fourth Youth Olympic Games in Dakar, Senegal, its second-best showing at the Youth Olympics. India’s first Youth Olympic boxing golds came in the boys’ 50 kg and the girls’ 48 kg (Gunjan) events. Swimmer Dhinidhi Desinghu became the first Indian to win two medals at one edition, and Tirthank Pegu the first Indian male swimmer to win a Youth Olympic medal.',
      hi: 'भारत ने सेनेगल के डकार में चौथे यूथ ओलंपिक खेलों में 10 पदक (2 स्वर्ण, 3 रजत और 5 कांस्य) जीते, जो यूथ ओलंपिक में उसका दूसरा सबसे अच्छा प्रदर्शन है। मुक्केबाज़ी में भारत के पहले यूथ ओलंपिक स्वर्ण लड़कों के 50 किग्रा और लड़कियों के 48 किग्रा (गुंजन) में आए। तैराक धिनिधि देसिंघु एक ही संस्करण में दो पदक जीतने वाली पहली भारतीय बनीं, और तीर्थांक पेगु यूथ ओलंपिक पदक जीतने वाले पहले भारतीय पुरुष तैराक बने।',
    },
    source: pib(2351129, 2351171),
    questions: [
      {
        question: { en: 'Where were the fourth Youth Olympic Games held?', hi: 'चौथे यूथ ओलंपिक खेल कहाँ हुए?' },
        options: { en: ['Buenos Aires, Argentina', 'Dakar, Senegal', 'Nanjing, China', 'Singapore'], hi: ['ब्यूनस आयर्स, अर्जेंटीना', 'डकार, सेनेगल', 'नानजिंग, चीन', 'सिंगापुर'] },
        answer: 1,
        explanation: { en: 'The fourth Youth Olympic Games were held in Dakar, Senegal, where India won 10 medals.', hi: 'चौथे यूथ ओलंपिक खेल सेनेगल के डकार में हुए, जहाँ भारत ने 10 पदक जीते।' },
      },
      {
        question: { en: 'Who became the first Indian to win two medals at a single edition of the Youth Olympic Games?', hi: 'यूथ ओलंपिक खेलों के एक ही संस्करण में दो पदक जीतने वाली पहली भारतीय कौन बनीं?' },
        options: { en: ['Tanvi Patri', 'Dhinidhi Desinghu', 'Gunjan', 'Shourya Ambure'], hi: ['तन्वी पात्री', 'धिनिधि देसिंघु', 'गुंजन', 'शौर्य अम्बुरे'] },
        answer: 1,
        explanation: { en: 'Swimmer Dhinidhi Desinghu won two bronze medals, in the girls’ 100 m and 200 m freestyle.', hi: 'तैराक धिनिधि देसिंघु ने लड़कियों की 100 मीटर और 200 मीटर फ़्रीस्टाइल में दो कांस्य पदक जीते।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-17-vande-bharat-jammu-srinagar',
    date: '2026-12-17',
    category: 'economy',
    title: { en: 'Third pair of Vande Bharat trains starts on the Jammu Tawi-Srinagar route', hi: 'जम्मू तवी-श्रीनगर मार्ग पर वंदे भारत ट्रेनों की तीसरी जोड़ी शुरू' },
    summary: {
      en: 'A third pair of Vande Bharat trains was flagged off on the Jammu Tawi-Srinagar route on 17 December 2026. It runs 6 days a week, every day except Wednesday, and can work at temperatures as low as minus 20 degrees Celsius. The route uses the 272 km Udhampur-Srinagar-Baramulla Rail Link, which has 36 tunnels and 943 bridges, including the Chenab and Anji Khad bridges.',
      hi: '17 दिसंबर 2026 को जम्मू तवी-श्रीनगर मार्ग पर वंदे भारत ट्रेनों की तीसरी जोड़ी को हरी झंडी दिखाई गई। यह हफ़्ते में 6 दिन, बुधवार को छोड़कर हर दिन, चलती है और शून्य से 20 डिग्री सेल्सियस नीचे तक के तापमान में काम कर सकती है। यह मार्ग 272 किमी लंबे उधमपुर-श्रीनगर-बारामूला रेल लिंक का उपयोग करता है, जिसमें 36 सुरंगें और 943 पुल हैं, जिनमें चिनाब और अंजी खड्ड पुल शामिल हैं।',
    },
    source: pib(2351047, 2351127),
    questions: [
      {
        question: { en: 'How long is the Udhampur-Srinagar-Baramulla Rail Link (USBRL)?', hi: 'उधमपुर-श्रीनगर-बारामूला रेल लिंक (USBRL) कितना लंबा है?' },
        options: { en: ['118 km', '272 km', '326 km', '410 km'], hi: ['118 किमी', '272 किमी', '326 किमी', '410 किमी'] },
        answer: 1,
        explanation: { en: 'USBRL is 272 km long, with 36 tunnels and 943 bridges.', hi: 'USBRL 272 किमी लंबा है, जिसमें 36 सुरंगें और 943 पुल हैं।' },
      },
      {
        question: { en: 'On which day of the week does the new Jammu Tawi-Srinagar Vande Bharat not run?', hi: 'नई जम्मू तवी-श्रीनगर वंदे भारत हफ़्ते के किस दिन नहीं चलती?' },
        options: { en: ['Monday', 'Wednesday', 'Friday', 'Sunday'], hi: ['सोमवार', 'बुधवार', 'शुक्रवार', 'रविवार'] },
        answer: 1,
        explanation: { en: 'The train runs 6 days a week, every day except Wednesday.', hi: 'यह ट्रेन हफ़्ते में 6 दिन, बुधवार को छोड़कर हर दिन चलती है।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-17-gi-rice-export-usa',
    date: '2026-12-17',
    category: 'economy',
    title: { en: 'First export of GI-tagged Tulaipanji and Gobindabhog rice to the USA', hi: 'GI टैग वाले तुलाईपांजी और गोविंदभोग चावल का अमेरिका को पहला निर्यात' },
    summary: {
      en: 'APEDA flagged off the first-ever export of 5 MT of GI-tagged Tulaipanji rice along with 8 MT of GI-tagged Gobindabhog rice from West Bengal to the USA. The shipment went to Tacoma Port in Washington. APEDA Chairman Abhishek Dev flagged it off virtually.',
      hi: 'APEDA ने पश्चिम बंगाल से अमेरिका को 5 मीट्रिक टन GI टैग वाले तुलाईपांजी चावल और 8 मीट्रिक टन GI टैग वाले गोविंदभोग चावल के पहले निर्यात को हरी झंडी दिखाई। यह खेप वॉशिंगटन के टकोमा बंदरगाह गई। APEDA के अध्यक्ष अभिषेक देव ने इसे ऑनलाइन हरी झंडी दिखाई।',
    },
    source: pib(2351065, 2351104),
    questions: [
      {
        question: { en: 'The GI-tagged Tulaipanji and Gobindabhog rice exported to the USA in December 2026 came from which state?', hi: 'दिसंबर 2026 में अमेरिका को निर्यात किया गया GI टैग वाला तुलाईपांजी और गोविंदभोग चावल किस राज्य से था?' },
        options: { en: ['Odisha', 'Assam', 'West Bengal', 'Bihar'], hi: ['ओडिशा', 'असम', 'पश्चिम बंगाल', 'बिहार'] },
        answer: 2,
        explanation: { en: 'Both GI-tagged rice varieties were exported from West Bengal.', hi: 'GI टैग वाली दोनों चावल किस्में पश्चिम बंगाल से निर्यात की गईं।' },
      },
      {
        question: { en: 'To which US port did the first shipment of GI-tagged Tulaipanji and Gobindabhog rice go?', hi: 'GI टैग वाले तुलाईपांजी और गोविंदभोग चावल की पहली खेप अमेरिका के किस बंदरगाह गई?' },
        options: { en: ['Port of Los Angeles', 'Tacoma Port', 'Port of New York', 'Port of Houston'], hi: ['लॉस एंजिल्स बंदरगाह', 'टकोमा बंदरगाह', 'न्यूयॉर्क बंदरगाह', 'ह्यूस्टन बंदरगाह'] },
        answer: 1,
        explanation: { en: 'The shipment of 5 MT of Tulaipanji and 8 MT of Gobindabhog rice went to Tacoma Port, Washington.', hi: '5 मीट्रिक टन तुलाईपांजी और 8 मीट्रिक टन गोविंदभोग चावल की खेप वॉशिंगटन के टकोमा बंदरगाह गई।' },
      },
    ],
  },
  {
    id: 'ca-2026-12-17-amini-a22-commissioning',
    date: '2026-12-17',
    category: 'defence',
    title: { en: 'Navy to commission anti-submarine craft Amini and diving support craft A22 at Visakhapatnam', hi: 'नौसेना विशाखापत्तनम में पनडुब्बी-रोधी जहाज़ अमिनी और डाइविंग सपोर्ट क्राफ़्ट A22 को शामिल करेगी' },
    summary: {
      en: 'The Indian Navy was to commission the Anti-Submarine Warfare Shallow Water Craft Amini (P75) and Diving Support Craft A22 at Visakhapatnam on 18 December 2026, in the presence of Eastern Naval Command chief Vice Admiral Sanjay Bhalla. Amini was built by Garden Reach Shipbuilders and Engineers (GRSE) and is named after Amini island in Lakshadweep.',
      hi: 'भारतीय नौसेना को 18 दिसंबर 2026 को विशाखापत्तनम में पूर्वी नौसेना कमान के प्रमुख वाइस एडमिरल संजय भल्ला की उपस्थिति में पनडुब्बी-रोधी उथले पानी का जहाज़ अमिनी (P75) और डाइविंग सपोर्ट क्राफ़्ट A22 कमीशन करने थे। अमिनी को गार्डन रीच शिपबिल्डर्स एंड इंजीनियर्स (GRSE) ने बनाया है और इसका नाम लक्षद्वीप के अमिनी द्वीप पर है।',
    },
    source: pib(2351051, 2351145),
    questions: [
      {
        question: { en: 'The Navy’s anti-submarine craft Amini is named after an island in which Union Territory?', hi: 'नौसेना के पनडुब्बी-रोधी जहाज़ अमिनी का नाम किस केंद्र शासित प्रदेश के द्वीप पर है?' },
        options: { en: ['Andaman and Nicobar Islands', 'Lakshadweep', 'Dadra and Nagar Haveli and Daman and Diu', 'Puducherry'], hi: ['अंडमान और निकोबार द्वीप समूह', 'लक्षद्वीप', 'दादरा और नगर हवेली और दमन और दीव', 'पुडुचेरी'] },
        answer: 1,
        explanation: { en: 'Amini is named after Amini island in Lakshadweep.', hi: 'अमिनी का नाम लक्षद्वीप के अमिनी द्वीप पर है।' },
      },
      {
        question: { en: 'Which shipyard built the anti-submarine warfare shallow water craft Amini?', hi: 'पनडुब्बी-रोधी उथले पानी का जहाज़ अमिनी किस शिपयार्ड ने बनाया?' },
        options: { en: ['Cochin Shipyard Ltd', 'Garden Reach Shipbuilders and Engineers', 'Mazagon Dock Shipbuilders', 'Goa Shipyard Ltd'], hi: ['कोचीन शिपयार्ड लिमिटेड', 'गार्डन रीच शिपबिल्डर्स एंड इंजीनियर्स', 'मझगांव डॉक शिपबिल्डर्स', 'गोवा शिपयार्ड लिमिटेड'] },
        answer: 1,
        explanation: { en: 'Amini was built by Garden Reach Shipbuilders and Engineers (GRSE).', hi: 'अमिनी को गार्डन रीच शिपबिल्डर्स एंड इंजीनियर्स (GRSE) ने बनाया।' },
      },
    ],
  },
];
