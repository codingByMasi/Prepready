// Exam pack: UPSC Combined Defence Services (CDS) written exam, from the CDS (I) 2027 notice.
const notice = 'https://www.upsc.gov.in/uploads/2026/09/Notif-CDSE-I-27-Engl-02122027.pdf';
const papers = 'https://www.upsc.gov.in/exam-documents/question-papers/';

export default {
  id: 'cds',
  country: 'in',
  group: 'upsc',
  name: { en: 'CDS', hi: 'CDS' },
  fullName: { en: 'UPSC Combined Defence Services Examination, written papers', hi: 'UPSC सम्मिलित रक्षा सेवा परीक्षा, लिखित प्रश्नपत्र' },
  // Question counts come from UPSC's 2026 question booklets, but the marks per question are not stated (English and General Knowledge have 120 questions for 100 marks), and the three papers are separate, so there is no mock test.
  patternConfirmed: false,
  minutes: 120,
  marksPerQuestion: null,
  totalMarks: 300,
  negative: { value: null, label: { en: 'one third of the question\'s marks for a wrong answer', hi: 'गलत उत्तर पर उस प्रश्न के अंकों का एक-तिहाई' } },
  sections: [
    { subject: 'english', name: { en: 'English (100 marks, 2 hours)', hi: 'अंग्रेज़ी (100 अंक, 2 घंटे)' }, questions: 120 },
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'General Knowledge (100 marks, 2 hours)', hi: 'सामान्य ज्ञान (100 अंक, 2 घंटे)' }, questions: 120 },
    { subject: 'maths', name: { en: 'Elementary Mathematics (100 marks, 2 hours; not for OTA)', hi: 'प्रारंभिक गणित (100 अंक, 2 घंटे; OTA के लिए नहीं)' }, questions: 100 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'UPSC, CDS Examination (I) 2027 notice (Notice No. 04/2027), Appendix I and II', url: notice },
  official: { name: { en: 'Union Public Service Commission, upsc.gov.in', hi: 'संघ लोक सेवा आयोग, upsc.gov.in' }, url: 'https://upsc.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Questions per paper (2026 booklets)', hi: 'हर प्रश्नपत्र में प्रश्न (2026 की प्रश्न पुस्तिकाएँ)' },
      value: { en: 'The CDS (II) 2026 question booklets on the UPSC website: English 120 items, General Knowledge 120 items and Elementary Mathematics 100 items, each paper 2 hours and 100 marks, with all items in a paper carrying equal marks.', hi: 'UPSC की वेबसाइट पर CDS (II) 2026 की प्रश्न पुस्तिकाएँ: अंग्रेज़ी 120 प्रश्न, सामान्य ज्ञान 120 प्रश्न और प्रारंभिक गणित 100 प्रश्न, हर प्रश्नपत्र 2 घंटे और 100 अंक का, और एक प्रश्नपत्र के सभी प्रश्नों के अंक बराबर।' },
      ref: { en: 'UPSC question papers page, CDS (II) 2026 booklets, cover pages (uploaded 14.09.2026)', hi: 'UPSC प्रश्न पत्र पेज, CDS (II) 2026 की पुस्तिकाएँ, पहले पेज (14.09.2026 को अपलोड)' },
      url: papers,
    },
    {
      label: { en: 'Written exam (2027 notice)', hi: 'लिखित परीक्षा (2027 की सूचना)' },
      value: { en: 'For IMA, INA and AFA: English, General Knowledge and Elementary Mathematics, 100 marks and 2 hours each, 300 marks in all, then an SSB interview of 300 marks. For OTA: English and General Knowledge only, 200 marks, then an SSB interview of 200 marks.', hi: 'IMA, INA और AFA के लिए: अंग्रेज़ी, सामान्य ज्ञान और प्रारंभिक गणित, हर एक 100 अंक और 2 घंटे, कुल 300 अंक, फिर 300 अंकों का SSB इंटरव्यू। OTA के लिए: केवल अंग्रेज़ी और सामान्य ज्ञान, 200 अंक, फिर 200 अंकों का SSB इंटरव्यू।' },
      ref: { en: '2027 notice, Appendix I, Part A', hi: '2027 की सूचना, परिशिष्ट I, भाग A' },
      url: notice,
    },
    {
      label: { en: 'Negative marking', hi: 'नेगेटिव मार्किंग' },
      value: { en: 'One third of the marks of a question is cut for each wrong answer. Marking more than one answer counts as wrong. A blank question loses nothing.', hi: 'हर गलत उत्तर पर उस प्रश्न के अंकों का एक-तिहाई कटता है। एक से ज़्यादा उत्तर देना गलत माना जाता है। खाली छोड़े प्रश्न पर कोई अंक नहीं कटता।' },
      ref: { en: '2027 notice, Appendix II, para 3', hi: '2027 की सूचना, परिशिष्ट II, पैरा 3' },
      url: notice,
    },
    {
      label: { en: 'Age (CDS I 2027)', hi: 'आयु (CDS I 2027)' },
      value: { en: 'IMA and INA: unmarried men born between 01.01.2004 and 01.01.2009. AFA: born between 01.01.2004 and 01.01.2008 (up to 26 years with a DGCA commercial pilot licence). OTA men and women: born between 01.01.2003 and 01.01.2009.', hi: 'IMA और INA: 01.01.2004 से 01.01.2009 के बीच जन्मे अविवाहित पुरुष। AFA: 01.01.2004 से 01.01.2008 के बीच जन्मे (DGCA कमर्शियल पायलट लाइसेंस वालों के लिए 26 वर्ष तक)। OTA पुरुष और महिला: 01.01.2003 से 01.01.2009 के बीच जन्मे।' },
      ref: { en: '2027 notice, para 3(b)', hi: '2027 की सूचना, पैरा 3(b)' },
      url: notice,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: { en: 'IMA and OTA: a degree from a recognised university. INA: an engineering degree, or B.Sc. with Physics, with Physics and Maths at 10+2. AFA: a degree with Physics and Maths at 10+2, or B.E. Final year students may apply.', hi: 'IMA और OTA: मान्यता प्राप्त विश्वविद्यालय से डिग्री। INA: इंजीनियरिंग डिग्री, या भौतिकी के साथ B.Sc., और 10+2 में भौतिकी व गणित। AFA: 10+2 में भौतिकी व गणित के साथ डिग्री, या B.E.। अंतिम वर्ष के छात्र भी आवेदन कर सकते हैं।' },
      ref: { en: '2027 notice, para 3(c)', hi: '2027 की सूचना, पैरा 3(c)' },
      url: notice,
    },
    {
      label: { en: 'Vacancies (CDS I 2027)', hi: 'रिक्तियाँ (CDS I 2027)' },
      value: { en: '451 in all: IMA 100, INA 26, AFA 32, OTA men 275, OTA women 18. The numbers may change.', hi: 'कुल 451: IMA 100, INA 26, AFA 32, OTA पुरुष 275, OTA महिला 18। संख्या बदल सकती है।' },
      ref: { en: '2027 notice, vacancy table', hi: '2027 की सूचना, रिक्तियों की तालिका' },
      url: notice,
    },
    {
      label: { en: 'Dates (CDS I 2027)', hi: 'तारीख़ें (CDS I 2027)' },
      value: { en: 'Notice 02.12.2026, apply by 22.12.2026 (6 PM), exam on 11.04.2027.', hi: 'सूचना 02.12.2026, आवेदन 22.12.2026 (शाम 6 बजे) तक, परीक्षा 11.04.2027 को।' },
      ref: { en: '2027 notice, cover page and para 6', hi: '2027 की सूचना, पहला पेज और पैरा 6' },
      url: notice,
    },
  ],
  pay: [
    {
      label: { en: 'Stipend in training', hi: 'प्रशिक्षण में वृत्तिका (स्टाइपेंड)' },
      value: { en: 'Rs. 56,100 a month for cadets at IMA, INA, AFA and OTA (the starting pay of Level 10).', hi: 'IMA, INA, AFA और OTA में कैडेट को ₹56,100 प्रति माह (लेवल 10 का शुरुआती वेतन)।' },
      ref: { en: '2027 notice, Appendix IV', hi: '2027 की सूचना, परिशिष्ट IV' },
      url: notice,
    },
    {
      label: { en: 'Lieutenant (after commission)', hi: 'लेफ़्टिनेंट (कमीशन के बाद)' },
      value: { en: 'Level 10, Rs. 56,100 to 1,77,500, plus Military Service Pay of Rs. 15,500 a month.', hi: 'लेवल 10, ₹56,100 से 1,77,500, साथ में ₹15,500 प्रति माह मिलिट्री सर्विस पे।' },
      ref: { en: '2027 notice, Appendix IV', hi: '2027 की सूचना, परिशिष्ट IV' },
      url: notice,
    },
  ],
  syllabus: [
    {
      name: { en: 'Elementary Mathematics (matriculation level)', hi: 'प्रारंभिक गणित (मैट्रिक स्तर)' },
      topics: {
        en: ['Arithmetic: number system, square roots, decimals, unitary method, time and distance, time and work, percentages, simple and compound interest, profit and loss, ratio and proportion, variation', 'Elementary number theory: division algorithm, prime and composite numbers, tests of divisibility, HCF and LCM, Euclidean algorithm, logarithms to base 10', 'Algebra: polynomials, quadratic equations with real roots, simultaneous linear equations and inequations, set language, laws of indices', 'Trigonometry: ratios for 0° to 90°, standard angles, simple identities, heights and distances', 'Geometry: lines and angles, triangles, congruence and similarity, parallelograms, circles, loci', 'Mensuration: areas, surface areas and volumes of common figures and solids', 'Statistics: collection of data, graphs, measures of central tendency'],
        hi: ['अंकगणित: संख्या पद्धति, वर्गमूल, दशमलव, ऐकिक नियम, समय और दूरी, समय और कार्य, प्रतिशत, साधारण और चक्रवृद्धि ब्याज, लाभ और हानि, अनुपात और समानुपात, विचरण', 'प्रारंभिक संख्या सिद्धांत: विभाजन एल्गोरिथ्म, अभाज्य और भाज्य संख्याएँ, विभाज्यता के नियम, HCF और LCM, यूक्लिड एल्गोरिथ्म, आधार 10 पर लघुगणक', 'बीजगणित: बहुपद, वास्तविक मूलों वाले द्विघात समीकरण, युगपत रैखिक समीकरण और असमिकाएँ, समुच्चय की भाषा, घातांक के नियम', 'त्रिकोणमिति: 0° से 90° तक के अनुपात, मानक कोण, सरल सर्वसमिकाएँ, ऊँचाई और दूरी', 'ज्यामिति: रेखाएँ और कोण, त्रिभुज, सर्वांगसमता और समरूपता, समांतर चतुर्भुज, वृत्त, बिंदुपथ', 'क्षेत्रमिति: सामान्य आकृतियों और ठोसों के क्षेत्रफल, पृष्ठीय क्षेत्रफल और आयतन', 'सांख्यिकी: आँकड़ों का संग्रह, ग्राफ़, केंद्रीय प्रवृत्ति के माप'],
      },
    },
    {
      name: { en: 'General Knowledge (level of an educated person)', hi: 'सामान्य ज्ञान (एक शिक्षित व्यक्ति के स्तर का)' },
      topics: {
        en: ['Current events and everyday observation', 'Scientific side of everyday matters', 'History of India', 'Geography'],
        hi: ['समसामयिक घटनाएँ और रोज़ का अवलोकन', 'रोज़ की बातों का वैज्ञानिक पक्ष', 'भारत का इतिहास', 'भूगोल'],
      },
    },
    {
      name: { en: 'English', hi: 'अंग्रेज़ी' },
      topics: { en: ['Understanding of English and workmanlike use of words'], hi: ['अंग्रेज़ी की समझ और शब्दों का सही प्रयोग'] },
    },
  ],
  syllabusSource: { name: 'UPSC, CDS (I) 2027 notice, Appendix I, Part B', url: notice },
  notConfirmed: {
    en: [
      'The marks for each question: the notice gives 100 marks per paper and the booklets give the number of questions, but neither states the marks per question.',
      'Height and other physical standards: not checked for this guide.',
    ],
    hi: [
      'हर प्रश्न के अंक: सूचना में हर प्रश्नपत्र के 100 अंक और पुस्तिकाओं में प्रश्नों की संख्या दी है, पर किसी में भी प्रति प्रश्न अंक नहीं लिखे।',
      'लंबाई और दूसरे शारीरिक मानक: इस गाइड के लिए नहीं जाँचे गए।',
    ],
  },
  intro: {
    en: [
      'The CDS exam, held by UPSC, selects graduates for the Indian Military Academy (IMA), Indian Naval Academy (INA), Air Force Academy (AFA) and Officers\' Training Academy (OTA). The CDS (I) 2027 notice lists 451 vacancies, with the exam on 11 April 2027.',
      'IMA, INA and AFA candidates write three objective papers of 100 marks each: English (120 questions), General Knowledge (120) and Elementary Mathematics (100). OTA candidates write only English and General Knowledge. A wrong answer costs one third of the question\'s marks.',
    ],
    hi: [
      'CDS परीक्षा UPSC कराता है। इससे भारतीय सैन्य अकादमी (IMA), भारतीय नौसेना अकादमी (INA), वायु सेना अकादमी (AFA) और ऑफ़िसर्स ट्रेनिंग अकादमी (OTA) के लिए स्नातक चुने जाते हैं। CDS (I) 2027 की सूचना में 451 रिक्तियाँ हैं और परीक्षा 11 अप्रैल 2027 को है।',
      'IMA, INA और AFA के उम्मीदवार 100-100 अंक के तीन वस्तुनिष्ठ प्रश्नपत्र देते हैं: अंग्रेज़ी (120 प्रश्न), सामान्य ज्ञान (120) और प्रारंभिक गणित (100)। OTA के उम्मीदवार केवल अंग्रेज़ी और सामान्य ज्ञान देते हैं। गलत उत्तर पर प्रश्न के अंकों का एक-तिहाई कटता है।',
    ],
  },
  prepTips: {
    en: [
      'Elementary Mathematics is at matriculation (class 10) level, so the maths sets on this site match it well: practise arithmetic, algebra, geometry and mensuration.',
      'Calculators are not allowed: build speed in mental arithmetic and squares.',
      'For General Knowledge, revise Indian history, geography and the science of everyday life, and follow current events.',
      'Because a wrong answer costs one third of the marks, answer only when you can rule out most options.',
    ],
    hi: [
      'प्रारंभिक गणित मैट्रिक (कक्षा 10) स्तर का है, इसलिए इस साइट के गणित सेट इसके लिए ठीक हैं: अंकगणित, बीजगणित, ज्यामिति और क्षेत्रमिति का अभ्यास करें।',
      'कैलकुलेटर की अनुमति नहीं है: मौखिक गणना और वर्ग याद करके रफ़्तार बढ़ाएँ।',
      'सामान्य ज्ञान के लिए भारत का इतिहास, भूगोल और रोज़ की ज़िंदगी का विज्ञान दोहराएँ और समसामयिक घटनाएँ पढ़ते रहें।',
      'गलत उत्तर पर एक-तिहाई अंक कटते हैं, इसलिए तभी उत्तर दें जब ज़्यादातर विकल्प हटा सकें।',
    ],
  },
};
