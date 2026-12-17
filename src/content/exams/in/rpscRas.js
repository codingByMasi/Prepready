// Exam pack: RPSC RAS/RTS preliminary exam (Rajasthan State and Subordinate Services Combined Competitive Exam), from the RPSC scheme of 09-01-2026.
const scheme = 'https://rpsc.rajasthan.gov.in/Static/Syllabus/7D943B35-2D9E-4E50-BC3E-3726268AE18B.pdf';

export default {
  id: 'rpsc-ras',
  country: 'in',
  group: 'state',
  state: 'rajasthan',
  name: { en: 'RPSC RAS Prelims', hi: 'RPSC RAS प्रारंभिक परीक्षा' },
  fullName: {
    en: 'Rajasthan State and Subordinate Services Combined Competitive (Preliminary) Examination, by RPSC',
    hi: 'राजस्थान राज्य एवं अधीनस्थ सेवाएँ संयुक्त प्रतियोगी (प्रारंभिक) परीक्षा, RPSC द्वारा',
  },
  // The scheme gives the paper, questions, marks and time, but its negative marking line ("1/3 mark") does not say plainly
  // whether it means one third of a mark or one third of a question's marks, so there is no mock test or marks calculator.
  patternConfirmed: false,
  mock: false,
  minutes: 180,
  marksPerQuestion: 4 / 3,
  totalQuestions: 150,
  totalMarks: 200,
  negative: { value: null, label: { en: '"1/3 mark" for each wrong answer, as written in the scheme', hi: 'हर गलत उत्तर पर "1/3 अंक", जैसा योजना में लिखा है' } },
  sections: [
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'General Knowledge and General Science (one paper)', hi: 'सामान्य ज्ञान एवं सामान्य विज्ञान (एक प्रश्न पत्र)' }, questions: 150 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'RPSC, scheme and syllabus of the RAS/RTS preliminary exam, dated 09-01-2026', url: scheme },
  official: { name: { en: 'Rajasthan Public Service Commission, Ajmer, rpsc.rajasthan.gov.in', hi: 'राजस्थान लोक सेवा आयोग, अजमेर, rpsc.rajasthan.gov.in' }, url: 'https://rpsc.rajasthan.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Preliminary exam', hi: 'प्रारंभिक परीक्षा' },
      value: {
        en: 'One objective paper, General Knowledge and General Science: 150 multiple choice questions of equal marks, 200 marks, 3 hours.',
        hi: 'एक वस्तुनिष्ठ प्रश्न पत्र, सामान्य ज्ञान एवं सामान्य विज्ञान: बराबर अंकों वाले 150 बहुविकल्पीय प्रश्न, 200 अंक, 3 घंटे।',
      },
      ref: { en: 'RPSC scheme dated 09-01-2026, scheme of preliminary examination', hi: 'RPSC की 09-01-2026 की योजना, प्रारंभिक परीक्षा की योजना' },
      url: scheme,
    },
    {
      label: { en: 'Screening test only', hi: 'केवल छँटनी परीक्षा' },
      value: {
        en: 'The preliminary exam only screens candidates for the main exam. Its marks are not counted in the final merit list.',
        hi: 'प्रारंभिक परीक्षा केवल मुख्य परीक्षा के लिए उम्मीदवार छाँटती है। इसके अंक अंतिम मेरिट सूची में नहीं जुड़ते।',
      },
      ref: { en: 'RPSC scheme dated 09-01-2026, scheme of preliminary examination', hi: 'RPSC की 09-01-2026 की योजना, प्रारंभिक परीक्षा की योजना' },
      url: scheme,
    },
  ],
  notConfirmed: {
    en: [
      'Negative marking: the scheme says "1/3 mark will be deducted for each wrong answer". It does not say plainly whether this is one third of a mark or one third of the marks of the question (each question carries 200/150 marks). Check the instructions on your question paper.',
      'How many questions come from each syllabus part: the scheme does not split the 150 questions by topic.',
      'Age limit, education needed, number of posts, the main exam papers and the interview: the RPSC advertisement pages could not be opened here.',
    ],
    hi: [
      'नेगेटिव मार्किंग: योजना में लिखा है कि "हर गलत उत्तर पर 1/3 अंक काटा जाएगा"। यह साफ़ नहीं लिखा कि यह एक अंक का तिहाई है या उस प्रश्न के अंकों का तिहाई (हर प्रश्न 200/150 अंक का है)। अपने प्रश्न पत्र के निर्देश देखें।',
      'हर पाठ्यक्रम भाग से कितने प्रश्न आते हैं: योजना 150 प्रश्नों को विषय के अनुसार नहीं बाँटती।',
      'आयु सीमा, ज़रूरी शिक्षा, पदों की संख्या, मुख्य परीक्षा के प्रश्न पत्र और साक्षात्कार: RPSC के विज्ञापन वाले पेज यहाँ नहीं खुल सके।',
    ],
  },
  syllabus: [
    {
      name: { en: 'General Knowledge and General Science: syllabus parts', hi: 'सामान्य ज्ञान एवं सामान्य विज्ञान: पाठ्यक्रम के भाग' },
      topics: {
        en: [
          'History, Art, Culture, Literature, Tradition and Heritage of Rajasthan',
          'Indian History',
          'Geography of World and India',
          'Geography of Rajasthan',
          'Indian Constitution, Political System and Governance',
          'Political and Administrative System of Rajasthan',
          'Economic Concepts and Indian Economy',
          'Economy of Rajasthan',
          'Science and Technology',
          'Reasoning and Mental Ability (with Basic Numeracy)',
          'Current Affairs and Issues (with special reference to Rajasthan)',
        ],
        hi: [
          'राजस्थान का इतिहास, कला, संस्कृति, साहित्य, परंपरा और विरासत',
          'भारत का इतिहास',
          'विश्व और भारत का भूगोल',
          'राजस्थान का भूगोल',
          'भारतीय संविधान, राजनीतिक व्यवस्था और शासन',
          'राजस्थान की राजनीतिक और प्रशासनिक व्यवस्था',
          'आर्थिक अवधारणाएँ और भारतीय अर्थव्यवस्था',
          'राजस्थान की अर्थव्यवस्था',
          'विज्ञान और प्रौद्योगिकी',
          'तर्कशक्ति और मानसिक योग्यता (आधारभूत संख्यात्मकता सहित)',
          'समसामयिक घटनाएँ और मुद्दे (राजस्थान के विशेष संदर्भ में)',
        ],
      },
    },
    {
      name: { en: 'Mental Ability', hi: 'मानसिक योग्यता' },
      topics: {
        en: ['Number and letter sequences', 'Coding and decoding', 'Problems on relations', 'Direction sense test', 'Logical Venn diagram', 'Ranking and seating arrangement', 'Shapes and their sub-sections'],
        hi: ['संख्या और अक्षर श्रृंखला', 'कूटलेखन और कूटवाचन', 'संबंधों पर प्रश्न', 'दिशा ज्ञान परीक्षण', 'तार्किक वेन आरेख', 'क्रम और बैठक व्यवस्था', 'आकृतियाँ और उनके उपभाग'],
      },
    },
    {
      name: { en: 'Basic Numeracy', hi: 'आधारभूत संख्यात्मकता' },
      topics: {
        en: ['Ratio, proportion and partnership, profit and loss', 'Percentage', 'Simple and compound interest', 'Perimeter and area of plane figures', 'Data analysis (tables, bar diagram, line graph, pie chart)', 'Mean (arithmetic, geometric and harmonic), median and mode', 'Permutation and combination', 'Probability (simple problems)'],
        hi: ['अनुपात, समानुपात और साझेदारी, लाभ और हानि', 'प्रतिशत', 'साधारण और चक्रवृद्धि ब्याज', 'समतल आकृतियों का परिमाप और क्षेत्रफल', 'आँकड़ों का विश्लेषण (सारणी, दंड आरेख, रेखा ग्राफ़, पाई चार्ट)', 'माध्य (समांतर, गुणोत्तर और हरात्मक), माध्यिका और बहुलक', 'क्रमचय और संचय', 'प्रायिकता (सरल प्रश्न)'],
      },
    },
  ],
  syllabusSource: { name: 'RPSC, RAS/RTS preliminary exam scheme and syllabus, dated 09-01-2026', url: scheme },
  intro: {
    en: [
      'RAS is the Rajasthan Public Service Commission (RPSC) exam for the Rajasthan Administrative Service and other state and subordinate services. It starts with a preliminary exam that only screens candidates for the main exam.',
      'The preliminary exam is one objective paper, General Knowledge and General Science: 150 questions, 200 marks, 3 hours. Its syllabus gives a large share to Rajasthan: its history and culture, geography, administration, economy and current affairs.',
    ],
    hi: [
      'RAS, राजस्थान लोक सेवा आयोग (RPSC) की परीक्षा है, जिससे राजस्थान प्रशासनिक सेवा और दूसरी राज्य और अधीनस्थ सेवाओं में भर्ती होती है। इसकी शुरुआत प्रारंभिक परीक्षा से होती है, जो केवल मुख्य परीक्षा के लिए उम्मीदवार छाँटती है।',
      'प्रारंभिक परीक्षा एक वस्तुनिष्ठ प्रश्न पत्र है, सामान्य ज्ञान एवं सामान्य विज्ञान: 150 प्रश्न, 200 अंक, 3 घंटे। इसके पाठ्यक्रम में राजस्थान का बड़ा हिस्सा है: उसका इतिहास और संस्कृति, भूगोल, प्रशासन, अर्थव्यवस्था और समसामयिक घटनाएँ।',
    ],
  },
  prepTips: {
    en: [
      'Read the official syllabus part by part: 5 of its 11 parts are about Rajasthan itself, so study Rajasthan along with India.',
      'Use the Rajasthan GK set for state basics, and the history, polity, geography and science sets for the national parts.',
      'Reasoning and basic numeracy are in the same paper: keep practising series, coding, directions, percentage, interest and ratio sets.',
      'With 150 questions in 180 minutes you have about 72 seconds a question, so practise with a timer.',
    ],
    hi: [
      'आधिकारिक पाठ्यक्रम को भाग के अनुसार पढ़ें: इसके 11 में से 5 भाग खुद राजस्थान पर हैं, इसलिए भारत के साथ राजस्थान भी पढ़ें।',
      'राज्य की मूल बातों के लिए राजस्थान GK सेट, और राष्ट्रीय भागों के लिए इतिहास, राजव्यवस्था, भूगोल और विज्ञान के सेट करें।',
      'तर्कशक्ति और आधारभूत संख्यात्मकता इसी प्रश्न पत्र में हैं: श्रृंखला, कूटलेखन, दिशा, प्रतिशत, ब्याज और अनुपात के सेट करते रहें।',
      '180 मिनट में 150 प्रश्न का मतलब है लगभग 72 सेकंड प्रति प्रश्न, इसलिए टाइमर लगाकर अभ्यास करें।',
    ],
  },
};
