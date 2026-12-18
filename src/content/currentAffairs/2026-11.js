// Current affairs for November 2026, written in our own words from PIB press releases (one source link per item).
const pr = (n) => `https://www.pib.gov.in/PressReleasePage.aspx?PRID=${n}`;
const pib = (en, hi) => ({ name: 'PIB', url: pr(en), ...(hi && { urlHi: pr(hi) }) });

export default [
  {
    id: 'ca-2026-11-19-harimau-shakti',
    date: '2026-11-19',
    category: 'defence',
    title: { en: 'India-Malaysia army exercise Harimau Shakti-VI begins in Ipoh', hi: 'भारत-मलेशिया सैन्य अभ्यास हरिमाउ शक्ति-VI इपोह में शुरू' },
    summary: {
      en: 'The 6th edition of the India-Malaysia joint military exercise Harimau Shakti is being held in Ipoh, Malaysia, from 19 to 30 November 2026. About 120 soldiers from each side take part. The focus is counter-terrorism operations in jungle and semi-urban areas under Chapter VII of the UN mandate.',
      hi: 'भारत-मलेशिया संयुक्त सैन्य अभ्यास हरिमाउ शक्ति का 6वाँ संस्करण 19 से 30 नवंबर 2026 तक मलेशिया के इपोह में हो रहा है। दोनों ओर से लगभग 120 सैनिक भाग ले रहे हैं। इसका ध्यान संयुक्त राष्ट्र के अधिदेश के अध्याय VII के तहत जंगल और अर्ध-शहरी इलाकों में आतंकवाद-रोधी अभियानों पर है।',
    },
    source: pib(2338498),
    questions: [
      {
        question: { en: 'Harimau Shakti is a joint military exercise between India and which country?', hi: 'हरिमाउ शक्ति भारत और किस देश के बीच संयुक्त सैन्य अभ्यास है?' },
        options: { en: ['Indonesia', 'Malaysia', 'Thailand', 'Singapore'], hi: ['इंडोनेशिया', 'मलेशिया', 'थाईलैंड', 'सिंगापुर'] },
        answer: 1,
        explanation: { en: 'Harimau Shakti is the India-Malaysia joint military exercise. Its 6th edition was held in Ipoh, Malaysia.', hi: 'हरिमाउ शक्ति भारत-मलेशिया संयुक्त सैन्य अभ्यास है। इसका 6वाँ संस्करण मलेशिया के इपोह में हुआ।' },
      },
      {
        question: { en: 'In which city was the 6th edition of exercise Harimau Shakti held in November 2026?', hi: 'नवंबर 2026 में हरिमाउ शक्ति अभ्यास का 6वाँ संस्करण किस शहर में हुआ?' },
        options: { en: ['Kuala Lumpur', 'Penang', 'Ipoh', 'Umroi'], hi: ['कुआलालंपुर', 'पेनांग', 'इपोह', 'उमरोई'] },
        answer: 2,
        explanation: { en: 'The exercise was held in Ipoh, Malaysia, from 19 to 30 November 2026.', hi: 'यह अभ्यास 19 से 30 नवंबर 2026 तक मलेशिया के इपोह में हुआ।' },
      },
    ],
  },
  {
    id: 'ca-2026-11-19-india-japan-2plus2',
    date: '2026-11-19',
    category: 'international',
    title: { en: 'Fourth India-Japan 2+2 ministerial meeting held in Tokyo', hi: 'टोक्यो में भारत-जापान की चौथी 2+2 मंत्रिस्तरीय बैठक' },
    summary: {
      en: 'Defence Minister Rajnath Singh and External Affairs Minister S Jaishankar met their Japanese counterparts in Tokyo on 19 November 2026 for the fourth India-Japan 2+2 meeting. Japan Air Self-Defence Force fighter jets visited India for the first time for exercise Veer Guardian 26. The year 2027, the 75th anniversary of ties, is to be the India-Japan Year of Shared Horizons.',
      hi: 'रक्षा मंत्री राजनाथ सिंह और विदेश मंत्री एस जयशंकर ने 19 नवंबर 2026 को टोक्यो में चौथी भारत-जापान 2+2 बैठक में जापान के मंत्रियों से मुलाकात की। जापान एयर सेल्फ-डिफेंस फोर्स के लड़ाकू विमान वीर गार्जियन 26 अभ्यास के लिए पहली बार भारत आए। संबंधों की 75वीं वर्षगांठ वाला वर्ष 2027 भारत-जापान साझा क्षितिज वर्ष (Year of Shared Horizons) होगा।',
    },
    source: pib(2338564, 2338730),
    questions: [
      {
        question: { en: 'Where was the fourth India-Japan 2+2 ministerial meeting held on 19 November 2026?', hi: '19 नवंबर 2026 को चौथी भारत-जापान 2+2 मंत्रिस्तरीय बैठक कहाँ हुई?' },
        options: { en: ['New Delhi', 'Osaka', 'Tokyo', 'Kyoto'], hi: ['नई दिल्ली', 'ओसाका', 'टोक्यो', 'क्योटो'] },
        answer: 2,
        explanation: { en: 'The meeting was held in Tokyo. The release says the next 2+2 meeting will be held in India.', hi: 'बैठक टोक्यो में हुई। विज्ञप्ति के अनुसार अगली 2+2 बैठक भारत में होगी।' },
      },
      {
        question: { en: 'In which India-Japan exercise did Japan Air Self-Defence Force fighters visit India for the first time?', hi: 'किस भारत-जापान अभ्यास में जापान एयर सेल्फ-डिफेंस फोर्स के लड़ाकू विमान पहली बार भारत आए?' },
        options: { en: ['Dharma Guardian', 'Veer Guardian 26', 'JIMEX', 'Shinyuu Maitri'], hi: ['धर्मा गार्जियन', 'वीर गार्जियन 26', 'जिमेक्स (JIMEX)', 'शिन्यू मैत्री'] },
        answer: 1,
        explanation: { en: 'The 2+2 meeting welcomed the first visit of Japan Air Self-Defence Force fighters to India for exercise Veer Guardian 26.', hi: '2+2 बैठक में वीर गार्जियन 26 अभ्यास के लिए जापान एयर सेल्फ-डिफेंस फोर्स के लड़ाकू विमानों के पहली बार भारत आने का स्वागत किया गया।' },
      },
    ],
  },
  {
    id: 'ca-2026-11-20-gopal-ratna',
    date: '2026-11-20',
    category: 'awards',
    title: { en: 'National Gopal Ratna Award 2026 winners announced', hi: 'राष्ट्रीय गोपाल रत्न पुरस्कार 2026 के विजेता घोषित' },
    summary: {
      en: 'The winners of the National Gopal Ratna Award 2026 were announced, chosen from 1583 applications. The award is given under the Rashtriya Gokul Mission in 3 categories; in two of them the 1st, 2nd and 3rd ranks get Rs 5 lakh, Rs 3 lakh and Rs 2 lakh. It was to be presented on 26 November, National Milk Day, in Patna.',
      hi: 'राष्ट्रीय गोपाल रत्न पुरस्कार 2026 के विजेता 1583 आवेदनों में से चुने गए। यह पुरस्कार राष्ट्रीय गोकुल मिशन के तहत 3 श्रेणियों में दिया जाता है; इनमें से दो श्रेणियों में पहली, दूसरी और तीसरी रैंक (1, 2, 3) को ₹5 लाख, ₹3 लाख और ₹2 लाख मिलते हैं। इसे 26 नवंबर, राष्ट्रीय दुग्ध दिवस, को पटना में दिया जाना था।',
    },
    source: pib(2339229, 2339331),
    questions: [
      {
        question: { en: 'The National Gopal Ratna Award is given under which scheme?', hi: 'राष्ट्रीय गोपाल रत्न पुरस्कार किस योजना के तहत दिया जाता है?' },
        options: { en: ['National Livestock Mission', 'Rashtriya Gokul Mission', 'PM Kisan', 'Animal Husbandry Infrastructure Development Fund'], hi: ['राष्ट्रीय पशुधन मिशन', 'राष्ट्रीय गोकुल मिशन', 'पीएम किसान', 'पशुपालन अवसंरचना विकास कोष'] },
        answer: 1,
        explanation: { en: 'The award is given under the Rashtriya Gokul Mission, which was launched in December 2014.', hi: 'यह पुरस्कार राष्ट्रीय गोकुल मिशन के तहत दिया जाता है, जो दिसंबर 2014 में शुरू हुआ था।' },
      },
      {
        question: { en: 'How much prize money does the 1st rank get in the National Gopal Ratna Award 2026?', hi: 'राष्ट्रीय गोपाल रत्न पुरस्कार 2026 में पहली रैंक (1) को कितनी इनाम राशि मिलती है?' },
        options: { en: ['Rs 2 lakh', 'Rs 3 lakh', 'Rs 5 lakh', 'Rs 10 lakh'], hi: ['₹2 लाख', '₹3 लाख', '₹5 लाख', '₹10 लाख'] },
        answer: 2,
        explanation: { en: 'The prize money is Rs 5 lakh, Rs 3 lakh and Rs 2 lakh for the first, second and third ranks.', hi: 'पहले, दूसरे और तीसरे स्थान के लिए इनाम ₹5 लाख, ₹3 लाख और ₹2 लाख है।' },
      },
    ],
  },
  {
    id: 'ca-2026-11-20-svanidhi-samman',
    date: '2026-11-20',
    category: 'awards',
    title: { en: 'SVANidhi Samman Awards 2026 presented', hi: 'स्वनिधि सम्मान पुरस्कार 2026 दिए गए' },
    summary: {
      en: 'Union Minister Manohar Lal gave the SVANidhi Samman Awards 2026: 52 awards and 5 special recognitions. PM SVANidhi, the loan scheme for street vendors, began in June 2020. About 81 lakh vendors have received more than 1.21 crore loans worth about Rs 20,000 crore.',
      hi: 'केंद्रीय मंत्री मनोहर लाल ने स्वनिधि सम्मान पुरस्कार 2026 दिए: 52 पुरस्कार और 5 विशेष सम्मान। रेहड़ी-पटरी वालों के लिए ऋण योजना पीएम स्वनिधि जून 2020 में शुरू हुई थी। लगभग 81 लाख विक्रेताओं को लगभग ₹20,000 करोड़ के 1.21 करोड़ से ज़्यादा ऋण मिले हैं।',
    },
    source: pib(2339164),
    questions: [
      {
        question: { en: 'PM SVANidhi gives small loans to which group?', hi: 'पीएम स्वनिधि किस वर्ग को छोटे ऋण देती है?' },
        options: { en: ['Farmers', 'Street vendors', 'Fishermen', 'Weavers'], hi: ['किसान', 'रेहड़ी-पटरी वाले विक्रेता', 'मछुआरे', 'बुनकर'] },
        answer: 1,
        explanation: { en: 'PM SVANidhi is a loan scheme for street vendors. It was launched in June 2020.', hi: 'पीएम स्वनिधि रेहड़ी-पटरी वाले विक्रेताओं के लिए ऋण योजना है। यह जून 2020 में शुरू हुई।' },
      },
      {
        question: { en: 'In which year was the PM SVANidhi scheme launched?', hi: 'पीएम स्वनिधि योजना किस वर्ष शुरू हुई?' },
        options: { en: ['2018', '2019', '2020', '2022'], hi: ['2018', '2019', '2020', '2022'] },
        answer: 2,
        explanation: { en: 'PM SVANidhi was launched in June 2020. About 81 lakh vendors have been helped so far.', hi: 'पीएम स्वनिधि जून 2020 में शुरू हुई। अब तक लगभग 81 लाख विक्रेताओं को मदद मिली है।' },
      },
    ],
  },
  {
    id: 'ca-2026-11-25-constitution-day',
    date: '2026-11-25',
    category: 'days',
    title: { en: 'Constitution Day 2026: Preamble reading in 23 languages', hi: 'संविधान दिवस 2026: 23 भाषाओं में प्रस्तावना पाठ' },
    summary: {
      en: 'Constitution Day is observed on 26 November, the day the Constitution was adopted in 1949. It has been observed since 2015. For 2026, people could read the Preamble online on MyGov in 23 languages (the 22 scheduled languages and English), and an online quiz ran from 18 to 26 November.',
      hi: 'संविधान दिवस 26 नवंबर को मनाया जाता है, जिस दिन 1949 में संविधान अपनाया गया था। यह 2015 से मनाया जा रहा है। 2026 में लोग MyGov पर 23 भाषाओं (22 अनुसूचित भाषाएँ और अंग्रेज़ी) में प्रस्तावना ऑनलाइन पढ़ सकते थे, और 18 से 26 नवंबर तक एक ऑनलाइन क्विज़ चली।',
    },
    source: pib(2341449, 2341482),
    questions: [
      {
        question: { en: 'Constitution Day is observed in India on which date?', hi: 'भारत में संविधान दिवस किस तारीख को मनाया जाता है?' },
        options: { en: ['26 January', '15 August', '26 November', '2 October'], hi: ['26 जनवरी', '15 अगस्त', '26 नवंबर', '2 अक्टूबर'] },
        answer: 2,
        explanation: { en: 'Constitution Day is on 26 November. On this day in 1949 the Constitution of India was adopted.', hi: 'संविधान दिवस 26 नवंबर को है। 1949 में इसी दिन भारत का संविधान अपनाया गया था।' },
      },
      {
        question: { en: 'Since which year has India observed Constitution Day?', hi: 'भारत किस वर्ष से संविधान दिवस मना रहा है?' },
        options: { en: ['2010', '2015', '2019', '1950'], hi: ['2010', '2015', '2019', '1950'] },
        answer: 1,
        explanation: { en: 'Constitution Day has been observed every year on 26 November since 2015.', hi: 'संविधान दिवस 2015 से हर साल 26 नवंबर को मनाया जा रहा है।' },
      },
    ],
  },
  {
    id: 'ca-2026-11-25-cie-scheme',
    date: '2026-11-25',
    category: 'schemes',
    title: { en: 'Cabinet approves Rs 11,000 crore scheme for construction equipment', hi: 'निर्माण उपकरण के लिए ₹11,000 करोड़ की योजना को कैबिनेट की मंज़ूरी' },
    summary: {
      en: 'The Union Cabinet approved a scheme of Rs 11,000 crore to promote making Construction and Infrastructure Equipment (CIE) in India, for 8 years from 2026-27. India’s CIE industry is the third largest in the world, after China and the USA. The scheme gives a sales-linked incentive that falls from 13% to 8% over the years.',
      hi: 'केंद्रीय मंत्रिमंडल ने भारत में निर्माण और अवसंरचना उपकरण (CIE) बनाने को बढ़ावा देने के लिए ₹11,000 करोड़ की योजना को 2026-27 से 8 वर्षों के लिए मंज़ूरी दी। भारत का CIE उद्योग चीन और अमेरिका के बाद दुनिया में तीसरा सबसे बड़ा है। योजना में बिक्री से जुड़ा प्रोत्साहन मिलेगा, जो सालों में 13% से घटकर 8% होगा।',
    },
    source: pib(2341171, 2341332),
    questions: [
      {
        question: { en: 'What is the outlay of the Construction and Infrastructure Equipment (CIE) scheme approved in November 2026?', hi: 'नवंबर 2026 में मंज़ूर निर्माण और अवसंरचना उपकरण (CIE) योजना का परिव्यय कितना है?' },
        options: { en: ['Rs 1,141 crore', 'Rs 5,000 crore', 'Rs 11,000 crore', 'Rs 30,000 crore'], hi: ['₹1,141 करोड़', '₹5,000 करोड़', '₹11,000 करोड़', '₹30,000 करोड़'] },
        answer: 2,
        explanation: { en: 'The CIE scheme has an outlay of Rs 11,000 crore over 8 years from 2026-27.', hi: 'CIE योजना का परिव्यय 2026-27 से 8 वर्षों में ₹11,000 करोड़ है।' },
      },
      {
        question: { en: 'Where does India’s construction and infrastructure equipment industry rank in the world?', hi: 'दुनिया में भारत के निर्माण और अवसंरचना उपकरण उद्योग का स्थान क्या है?' },
        options: { en: ['1st', '2nd', '3rd', '5th'], hi: ['पहला (1)', 'दूसरा (2)', 'तीसरा (3)', 'पाँचवाँ (5)'] },
        answer: 2,
        explanation: { en: 'The release says India’s CIE industry is the 3rd largest in the world, after China and the USA.', hi: 'विज्ञप्ति के अनुसार भारत का CIE उद्योग चीन और अमेरिका के बाद दुनिया में तीसरा (3) सबसे बड़ा है।' },
      },
    ],
  },
  {
    id: 'ca-2026-11-25-postal-operations',
    date: '2026-11-25',
    category: 'schemes',
    title: { en: 'Cabinet approves Rs 1,141 crore Postal Operations scheme', hi: '₹1,141 करोड़ की डाक संचालन योजना को कैबिनेट की मंज़ूरी' },
    summary: {
      en: 'The Union Cabinet approved the Postal Operations scheme with Rs 1,141 crore for 2026-27 to 2030-31, the cycle of the 16th Finance Commission. India Post has about 1.65 lakh post offices, of which 1,49,655 are in rural areas.',
      hi: 'केंद्रीय मंत्रिमंडल ने 2026-27 से 2030-31 तक, यानी 16वें वित्त आयोग की अवधि के लिए, ₹1,141 करोड़ की डाक संचालन योजना को मंज़ूरी दी। इंडिया पोस्ट के लगभग 1.65 लाख डाकघर हैं, जिनमें से 1,49,655 ग्रामीण क्षेत्रों में हैं।',
    },
    source: pib(2341194, 2341384),
    questions: [
      {
        question: { en: 'About how many post offices does India Post have, as stated in the November 2026 Cabinet release?', hi: 'नवंबर 2026 की कैबिनेट विज्ञप्ति के अनुसार इंडिया पोस्ट के लगभग कितने डाकघर हैं?' },
        options: { en: ['65,000', '1.65 lakh', '2.5 lakh', '3 lakh'], hi: ['65,000', '1.65 लाख', '2.5 लाख', '3 लाख'] },
        answer: 1,
        explanation: { en: 'India Post has about 1.65 lakh post offices. Of these, 1,49,655 are in rural areas.', hi: 'इंडिया पोस्ट के लगभग 1.65 लाख डाकघर हैं। इनमें से 1,49,655 ग्रामीण क्षेत्रों में हैं।' },
      },
      {
        question: { en: 'The Postal Operations scheme runs for the cycle of which Finance Commission?', hi: 'डाक संचालन योजना किस वित्त आयोग की अवधि के लिए है?' },
        options: { en: ['14th', '15th', '16th', '17th'], hi: ['14वाँ', '15वाँ', '16वाँ', '17वाँ'] },
        answer: 2,
        explanation: { en: 'The scheme covers 2026-27 to 2030-31, the cycle of the 16th Finance Commission.', hi: 'योजना 2026-27 से 2030-31 तक है, जो 16वें वित्त आयोग की अवधि है।' },
      },
    ],
  },
  {
    id: 'ca-2026-11-26-national-milk-day',
    date: '2026-11-26',
    category: 'days',
    title: { en: 'National Milk Day 2026 marked in Patna', hi: 'पटना में राष्ट्रीय दुग्ध दिवस 2026 मनाया गया' },
    summary: {
      en: 'National Milk Day was marked on 26 November 2026 at Bapu Sabhagar, Patna, as a tribute to Dr Verghese Kurien on his birth anniversary. India’s milk production for 2025-26 is estimated at 253.81 million tonnes, about one-fourth of the world’s milk. India is also 2nd in egg production and 4th in meat production.',
      hi: 'राष्ट्रीय दुग्ध दिवस 26 नवंबर 2026 को पटना के बापू सभागार में डॉ. वर्गीज़ कुरियन की जयंती पर उन्हें श्रद्धांजलि के रूप में मनाया गया। 2025-26 में भारत का दूध उत्पादन 253.81 मिलियन टन आँका गया है, जो दुनिया के दूध का लगभग एक-चौथाई है। भारत अंडा उत्पादन में दूसरे (2) और मांस उत्पादन में चौथे (4) स्थान पर भी है।',
    },
    source: pib(2341975, 2342183),
    questions: [
      {
        question: { en: 'National Milk Day on 26 November marks the birth anniversary of whom?', hi: '26 नवंबर को राष्ट्रीय दुग्ध दिवस किसकी जयंती पर मनाया जाता है?' },
        options: { en: ['M S Swaminathan', 'Verghese Kurien', 'Norman Borlaug', 'Tribhuvandas Patel'], hi: ['एम एस स्वामीनाथन', 'वर्गीज़ कुरियन', 'नॉर्मन बोरलॉग', 'त्रिभुवनदास पटेल'] },
        answer: 1,
        explanation: { en: 'National Milk Day pays tribute to Dr Verghese Kurien on his birth anniversary, 26 November.', hi: 'राष्ट्रीय दुग्ध दिवस 26 नवंबर को डॉ. वर्गीज़ कुरियन की जयंती पर उन्हें श्रद्धांजलि देता है।' },
      },
      {
        question: { en: 'What is India’s estimated milk production for 2025-26?', hi: '2025-26 में भारत का अनुमानित दूध उत्पादन कितना है?' },
        options: { en: ['187.75 million tonnes', '221.06 million tonnes', '253.81 million tonnes', '301.40 million tonnes'], hi: ['187.75 मिलियन टन', '221.06 मिलियन टन', '253.81 मिलियन टन', '301.40 मिलियन टन'] },
        answer: 2,
        explanation: { en: 'Milk production in 2025-26 is estimated at 253.81 million tonnes, about one-fourth of world milk production.', hi: '2025-26 में दूध उत्पादन 253.81 मिलियन टन आँका गया है, जो दुनिया के दूध उत्पादन का लगभग एक-चौथाई है।' },
      },
    ],
  },
  {
    id: 'ca-2026-11-28-kashi-tamil-sangamam',
    date: '2026-11-28',
    category: 'days',
    title: { en: 'Kashi Tamil Sangamam 5.0 opens in Varanasi', hi: 'वाराणसी में काशी तमिल संगमम 5.0 शुरू' },
    summary: {
      en: 'The Vice-President inaugurated Kashi Tamil Sangamam 5.0 in Varanasi on 28 November 2026. Its theme is “Thirukkural Payilvom – Thirukkural Abhyas Karen”, and the Thirukkural was released in 50 languages, including 10 foreign languages. About 1,400 people from Tamil Nadu are taking part.',
      hi: 'उपराष्ट्रपति ने 28 नवंबर 2026 को वाराणसी में काशी तमिल संगमम 5.0 का उद्घाटन किया। इसकी थीम “तिरुक्कुरल पयिलवोम – तिरुक्कुरल अभ्यास करें” है, और तिरुक्कुरल को 10 विदेशी भाषाओं सहित 50 भाषाओं में जारी किया गया। तमिलनाडु से लगभग 1,400 लोग भाग ले रहे हैं।',
    },
    source: pib(2343027, 2343071),
    questions: [
      {
        question: { en: 'Which classical Tamil work is the theme of Kashi Tamil Sangamam 5.0?', hi: 'काशी तमिल संगमम 5.0 की थीम किस शास्त्रीय तमिल ग्रंथ पर है?' },
        options: { en: ['Silappatikaram', 'Thirukkural', 'Manimekalai', 'Tolkappiyam'], hi: ['सिलप्पदिकारम', 'तिरुक्कुरल', 'मणिमेखलै', 'तोलकाप्पियम'] },
        answer: 1,
        explanation: { en: 'The theme is “Thirukkural Payilvom – Thirukkural Abhyas Karen”. The Thirukkural was released in 50 languages.', hi: 'थीम “तिरुक्कुरल पयिलवोम – तिरुक्कुरल अभ्यास करें” है। तिरुक्कुरल को 50 भाषाओं में जारी किया गया।' },
      },
      {
        question: { en: 'In how many languages was the Thirukkural released at Kashi Tamil Sangamam 5.0?', hi: 'काशी तमिल संगमम 5.0 में तिरुक्कुरल को कितनी भाषाओं में जारी किया गया?' },
        options: { en: ['22', '30', '50', '75'], hi: ['22', '30', '50', '75'] },
        answer: 2,
        explanation: { en: 'It was released in 50 languages, including 10 foreign languages.', hi: 'इसे 10 विदेशी भाषाओं सहित 50 भाषाओं में जारी किया गया।' },
      },
    ],
  },
  {
    id: 'ca-2026-11-28-iffi-57',
    date: '2026-11-28',
    category: 'awards',
    title: { en: '57th IFFI Goa ends: Golden Peacock to “Aquí”', hi: '57वाँ इफ्फी गोवा संपन्न: स्वर्ण मयूर “Aquí” को' },
    summary: {
      en: 'The 57th International Film Festival of India (IFFI) was held in Goa from 20 to 28 November 2026 with the theme “Stories Without Borders”. The Golden Peacock for best film went to “Aquí” by Tiago Guedes. Rishab Shetty won best actor for “Kantara: A Legend - Chapter 1”, and Spain was the Country of Honour.',
      hi: '57वाँ भारतीय अंतर्राष्ट्रीय फ़िल्म महोत्सव (इफ्फी) 20 से 28 नवंबर 2026 तक गोवा में “Stories Without Borders” थीम के साथ हुआ। सर्वश्रेष्ठ फ़िल्म का स्वर्ण मयूर टियागो गेडेस की “Aquí” को मिला। ऋषभ शेट्टी को “कांतारा: ए लेजेंड - चैप्टर 1” के लिए सर्वश्रेष्ठ अभिनेता का पुरस्कार मिला, और स्पेन सम्मानित देश (Country of Honour) था।',
    },
    source: pib(2343308, 2343335),
    questions: [
      {
        question: { en: 'Which film won the Golden Peacock at the 57th IFFI in Goa?', hi: 'गोवा में 57वें इफ्फी में स्वर्ण मयूर किस फ़िल्म को मिला?' },
        options: { en: ['Visitation', 'The Meltdown', 'Aquí', 'Rahma'], hi: ['Visitation', 'The Meltdown', 'Aquí', 'Rahma'] },
        answer: 2,
        explanation: { en: 'The Golden Peacock went to “Aquí” by Tiago Guedes. “Rahma” won the ICFT-UNESCO Gandhi Medal.', hi: 'स्वर्ण मयूर टियागो गेडेस की “Aquí” को मिला। “Rahma” को ICFT-यूनेस्को गांधी पदक मिला।' },
      },
      {
        question: { en: 'Which country was the Country of Honour at the 57th IFFI?', hi: '57वें इफ्फी में सम्मानित देश (Country of Honour) कौन था?' },
        options: { en: ['France', 'Japan', 'Spain', 'Brazil'], hi: ['फ़्रांस', 'जापान', 'स्पेन', 'ब्राज़ील'] },
        answer: 2,
        explanation: { en: 'Spain was the Country of Honour at the 57th IFFI, held in Goa from 20 to 28 November 2026.', hi: '20 से 28 नवंबर 2026 तक गोवा में हुए 57वें इफ्फी में स्पेन सम्मानित देश था।' },
      },
    ],
  },
  {
    id: 'ca-2026-11-29-mann-ki-baat-museums',
    date: '2026-11-29',
    category: 'awards',
    title: { en: 'Mann Ki Baat 140th episode: Indian museums win world praise', hi: 'मन की बात 140वाँ एपिसोड: भारतीय संग्रहालयों को दुनिया में सराहना' },
    summary: {
      en: 'In the 140th episode of Mann Ki Baat, the Prime Minister said Bihar Museum, Patna, is 9th among the world’s 100 best museums and first in Asia. Vadnagar Archaeological Museum won the Red Dot “Best of the Best” award in Berlin, a first for an Indian museum. He also said more than 14 lakh lost phones have been recovered through Sanchar Saathi.',
      hi: 'मन की बात के 140वें एपिसोड में प्रधानमंत्री ने बताया कि बिहार संग्रहालय, पटना, दुनिया के 100 सबसे अच्छे संग्रहालयों में 9वें स्थान पर और एशिया में पहले स्थान पर है। वडनगर पुरातत्व संग्रहालय ने बर्लिन में रेड डॉट “बेस्ट ऑफ़ द बेस्ट” पुरस्कार जीता, जो किसी भारतीय संग्रहालय के लिए पहली बार है। उन्होंने यह भी बताया कि संचार साथी से 14 लाख से ज़्यादा खोए फ़ोन वापस मिले हैं।',
    },
    source: pib(2343387),
    questions: [
      {
        question: { en: 'Which Indian museum was the first to win the Red Dot “Best of the Best” award?', hi: 'रेड डॉट “बेस्ट ऑफ़ द बेस्ट” पुरस्कार जीतने वाला पहला भारतीय संग्रहालय कौन-सा है?' },
        options: { en: ['National Museum, New Delhi', 'Vadnagar Archaeological Museum', 'Salar Jung Museum', 'Indian Museum, Kolkata'], hi: ['राष्ट्रीय संग्रहालय, नई दिल्ली', 'वडनगर पुरातत्व संग्रहालय', 'सालार जंग संग्रहालय', 'भारतीय संग्रहालय, कोलकाता'] },
        answer: 1,
        explanation: { en: 'Vadnagar Archaeological Museum won the Red Dot “Best of the Best” award in Berlin, the first Indian museum to do so.', hi: 'वडनगर पुरातत्व संग्रहालय ने बर्लिन में रेड डॉट “बेस्ट ऑफ़ द बेस्ट” पुरस्कार जीता। ऐसा करने वाला यह पहला भारतीय संग्रहालय है।' },
      },
      {
        question: { en: 'Which Indian museum is ranked first in Asia among the world’s 100 best museums, as said in Mann Ki Baat?', hi: 'मन की बात के अनुसार दुनिया के 100 सबसे अच्छे संग्रहालयों में एशिया में पहले स्थान पर कौन-सा भारतीय संग्रहालय है?' },
        options: { en: ['Bihar Museum, Patna', 'Chhatrapati Shivaji Maharaj Vastu Sangrahalaya', 'Victoria Memorial', 'Calico Museum'], hi: ['बिहार संग्रहालय, पटना', 'छत्रपति शिवाजी महाराज वास्तु संग्रहालय', 'विक्टोरिया मेमोरियल', 'कैलिको संग्रहालय'] },
        answer: 0,
        explanation: { en: 'Bihar Museum, Patna, is 9th among the world’s 100 best museums and first in Asia.', hi: 'बिहार संग्रहालय, पटना, दुनिया के 100 सबसे अच्छे संग्रहालयों में 9वें और एशिया में पहले स्थान पर है।' },
      },
    ],
  },
  {
    id: 'ca-2026-11-30-gdp-q2',
    date: '2026-11-30',
    category: 'economy',
    title: { en: 'India’s GDP grows 7.9% in July-September 2026', hi: 'जुलाई-सितंबर 2026 में भारत की GDP 7.9% बढ़ी' },
    summary: {
      en: 'India’s real GDP grew by 7.9% in the second quarter (July-September) of 2026-27, and nominal GDP grew by 12.5%. Real gross value added (GVA) grew by 7.8%. The secondary sector grew 9.6% and the tertiary sector 8.8%, while agriculture grew 2.1%.',
      hi: '2026-27 की दूसरी तिमाही (जुलाई-सितंबर) में भारत की वास्तविक GDP 7.9% और नाममात्र GDP 12.5% बढ़ी। वास्तविक सकल मूल्य वर्धन (GVA) 7.8% बढ़ा। द्वितीयक क्षेत्र 9.6% और तृतीयक क्षेत्र 8.8% बढ़ा, जबकि कृषि 2.1% बढ़ी।',
    },
    source: pib(2343758, 2343952),
    questions: [
      {
        question: { en: 'What was India’s real GDP growth in the second quarter (July-September) of 2026-27?', hi: '2026-27 की दूसरी तिमाही (जुलाई-सितंबर) में भारत की वास्तविक GDP वृद्धि कितनी रही?' },
        options: { en: ['6.8%', '7.4%', '7.9%', '8.2%'], hi: ['6.8%', '7.4%', '7.9%', '8.2%'] },
        answer: 2,
        explanation: { en: 'Real GDP grew by 7.9% in the second quarter of 2026-27. Nominal GDP grew by 12.5%.', hi: '2026-27 की दूसरी तिमाही में वास्तविक GDP 7.9% बढ़ी। नाममात्र GDP 12.5% बढ़ी।' },
      },
      {
        question: { en: 'Which sector grew the fastest in the second quarter of 2026-27?', hi: '2026-27 की दूसरी तिमाही में सबसे तेज़ कौन-सा क्षेत्र बढ़ा?' },
        options: { en: ['Primary sector', 'Secondary sector', 'Tertiary sector', 'Agriculture'], hi: ['प्राथमिक क्षेत्र', 'द्वितीयक क्षेत्र', 'तृतीयक क्षेत्र', 'कृषि'] },
        answer: 1,
        explanation: { en: 'The secondary sector grew 9.6%, ahead of the tertiary sector (8.8%) and the primary sector (1.2%).', hi: 'द्वितीयक क्षेत्र 9.6% बढ़ा, जो तृतीयक क्षेत्र (8.8%) और प्राथमिक क्षेत्र (1.2%) से आगे रहा।' },
      },
    ],
  },
  {
    id: 'ca-2026-11-30-itu-council',
    date: '2026-11-30',
    category: 'international',
    title: { en: 'India re-elected to ITU Council; to host PP-30 in 2030', hi: 'भारत ITU परिषद में फिर चुना गया; 2030 में PP-30 की मेज़बानी करेगा' },
    summary: {
      en: 'At the ITU Plenipotentiary Conference (PP-26) in Doha, which ended on 27 November 2026, India was re-elected to the ITU Council for 2027-2030 with 151 votes. India will also host the next Plenipotentiary Conference, PP-30, in 2030.',
      hi: 'दोहा में 27 नवंबर 2026 को समाप्त हुए ITU पूर्णाधिकार सम्मेलन (PP-26) में भारत को 151 वोटों के साथ 2027-2030 के लिए ITU परिषद में फिर से चुना गया। भारत 2030 में अगले पूर्णाधिकार सम्मेलन PP-30 की मेज़बानी भी करेगा।',
    },
    source: pib(2343836, 2343974),
    questions: [
      {
        question: { en: 'Where was the ITU Plenipotentiary Conference PP-26 held?', hi: 'ITU पूर्णाधिकार सम्मेलन PP-26 कहाँ हुआ?' },
        options: { en: ['Geneva', 'Doha', 'Dubai', 'Bucharest'], hi: ['जिनेवा', 'दोहा', 'दुबई', 'बुखारेस्ट'] },
        answer: 1,
        explanation: { en: 'PP-26 was held in Doha and ended on 27 November 2026. India was re-elected to the ITU Council there.', hi: 'PP-26 दोहा में हुआ और 27 नवंबर 2026 को समाप्त हुआ। वहीं भारत को ITU परिषद में फिर से चुना गया।' },
      },
      {
        question: { en: 'Which country will host the ITU Plenipotentiary Conference PP-30 in 2030?', hi: '2030 में ITU पूर्णाधिकार सम्मेलन PP-30 की मेज़बानी कौन-सा देश करेगा?' },
        options: { en: ['Qatar', 'Japan', 'India', 'Brazil'], hi: ['क़तर', 'जापान', 'भारत', 'ब्राज़ील'] },
        answer: 2,
        explanation: { en: 'India will host PP-30 in 2030. India was also re-elected to the ITU Council for 2027-2030 with 151 votes.', hi: 'भारत 2030 में PP-30 की मेज़बानी करेगा। भारत 151 वोटों के साथ 2027-2030 के लिए ITU परिषद में फिर से चुना भी गया।' },
      },
    ],
  },
];
