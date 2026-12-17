// Exam pack: UPSC Central Armed Police Forces (Assistant Commandants) exam, Paper I, from the CAPF (ACs) 2026 notice.
const notice = 'https://upsc.gov.in/uploads/2026/05/Central-Armed-Police-Forces-ACs-Examination-2026-Notice-E.pdf';
const papers = 'https://www.upsc.gov.in/exam-documents/question-papers/';

export default {
  id: 'capf-ac',
  country: 'in',
  group: 'upsc',
  name: { en: 'UPSC CAPF AC', hi: 'UPSC CAPF AC' },
  fullName: { en: 'UPSC Central Armed Police Forces (Assistant Commandants) Examination, Paper I', hi: 'UPSC केंद्रीय सशस्त्र पुलिस बल (सहायक कमांडेंट) परीक्षा, प्रश्नपत्र I' },
  // The Paper I question count comes from UPSC's 2026 question booklet, but the marks per question are not stated, and Paper II is written (essay and comprehension), so there is no mock test.
  patternConfirmed: false,
  minutes: 120,
  marksPerQuestion: null,
  totalMarks: 250,
  negative: { value: null, label: { en: 'one third of the question\'s marks for a wrong answer', hi: 'गलत उत्तर पर उस प्रश्न के अंकों का एक-तिहाई' } },
  sections: [
    { subject: 'awareness', bank: ['awareness', 'science', 'reasoning'], name: { en: 'Paper I: General Ability and Intelligence (250 marks, 2 hours)', hi: 'प्रश्नपत्र I: सामान्य योग्यता और बुद्धिमत्ता (250 अंक, 2 घंटे)' }, questions: 125 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'UPSC, CAPF (ACs) Examination 2026 notice (Notice No. 08/2026-CAPF, 20.02.2026), Appendix I and III', url: notice },
  official: { name: { en: 'Union Public Service Commission, upsc.gov.in', hi: 'संघ लोक सेवा आयोग, upsc.gov.in' }, url: 'https://upsc.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Questions in Paper I (2026 booklet)', hi: 'प्रश्नपत्र I में प्रश्न (2026 की प्रश्न पुस्तिका)' },
      value: { en: 'The CAPF (ACs) 2026 Paper I booklet on the UPSC website has 125 items, 2 hours, 250 marks.', hi: 'UPSC की वेबसाइट पर CAPF (ACs) 2026 के प्रश्नपत्र I की पुस्तिका में 125 प्रश्न हैं, 2 घंटे, 250 अंक।' },
      ref: { en: 'UPSC question papers page, CAPF (ACs) 2026 Paper I booklet, cover page (uploaded 20.07.2026)', hi: 'UPSC प्रश्न पत्र पेज, CAPF (ACs) 2026 प्रश्नपत्र I की पुस्तिका, पहला पेज (20.07.2026 को अपलोड)' },
      url: papers,
    },
    {
      label: { en: 'Written exam (2026 notice)', hi: 'लिखित परीक्षा (2026 की सूचना)' },
      value: { en: 'Paper I: General Ability and Intelligence, objective, 250 marks, 10 AM to 12 noon, in English and Hindi. Paper II: General Studies, Essay and Comprehension, written, 200 marks, 2 PM to 5 PM (essay 80 marks in English or Hindi; comprehension and précis 120 marks in English only). Paper II is checked only for those who pass Paper I.', hi: 'प्रश्नपत्र I: सामान्य योग्यता और बुद्धिमत्ता, वस्तुनिष्ठ, 250 अंक, सुबह 10 से दोपहर 12 बजे, अंग्रेज़ी और हिंदी में। प्रश्नपत्र II: सामान्य अध्ययन, निबंध और बोधगम्यता, लिखित, 200 अंक, दोपहर 2 से शाम 5 बजे (निबंध 80 अंक अंग्रेज़ी या हिंदी में; बोधगम्यता और सार लेखन 120 अंक केवल अंग्रेज़ी में)। प्रश्नपत्र II केवल उन्हीं का जाँचा जाता है जो प्रश्नपत्र I में पास हों।' },
      ref: { en: '2026 notice, Appendix I(A)(i)', hi: '2026 की सूचना, परिशिष्ट I(A)(i)' },
      url: notice,
    },
    {
      label: { en: 'Negative marking (Paper I)', hi: 'नेगेटिव मार्किंग (प्रश्नपत्र I)' },
      value: { en: 'One third of the marks of a question is cut for each wrong answer. Marking more than one answer counts as wrong. A blank question loses nothing.', hi: 'हर गलत उत्तर पर उस प्रश्न के अंकों का एक-तिहाई कटता है। एक से ज़्यादा उत्तर देना गलत माना जाता है। खाली छोड़े प्रश्न पर कोई अंक नहीं कटता।' },
      ref: { en: '2026 notice, Appendix III, para 3', hi: '2026 की सूचना, परिशिष्ट III, पैरा 3' },
      url: notice,
    },
    {
      label: { en: 'Later stages', hi: 'आगे के चरण' },
      value: { en: 'Physical standards and physical efficiency tests; only those who pass them are called to an interview of 150 marks. The final list is based on written marks plus interview marks.', hi: 'शारीरिक मानक और शारीरिक दक्षता परीक्षा; इनमें पास होने वाले ही 150 अंकों के इंटरव्यू में बुलाए जाते हैं। अंतिम सूची लिखित परीक्षा और इंटरव्यू के अंकों को जोड़कर बनती है।' },
      ref: { en: '2026 notice, Appendix I(A)(ii) to (v)', hi: '2026 की सूचना, परिशिष्ट I(A)(ii) से (v)' },
      url: notice,
    },
    {
      label: { en: 'Physical efficiency tests', hi: 'शारीरिक दक्षता परीक्षा' },
      value: { en: 'Men: 100 m in 16 seconds, 800 m in 3 min 45 sec, long jump 3.5 m (3 chances), shot put 7.26 kg 4.5 m (3 chances). Women: 100 m in 18 seconds, 800 m in 4 min 45 sec, long jump 3.0 m (3 chances).', hi: 'पुरुष: 100 मीटर 16 सेकंड में, 800 मीटर 3 मिनट 45 सेकंड में, लंबी कूद 3.5 मीटर (3 मौके), गोला फेंक 7.26 किग्रा 4.5 मीटर (3 मौके)। महिला: 100 मीटर 18 सेकंड में, 800 मीटर 4 मिनट 45 सेकंड में, लंबी कूद 3.0 मीटर (3 मौके)।' },
      ref: { en: '2026 notice, Appendix I(A)(ii)', hi: '2026 की सूचना, परिशिष्ट I(A)(ii)' },
      url: notice,
    },
    {
      label: { en: 'Height and weight', hi: 'लंबाई और वज़न' },
      value: { en: 'Men: height 165 cm, chest 81 cm, weight at least 50 kg. Women: height 157 cm, weight at least 46 kg.', hi: 'पुरुष: लंबाई 165 सेमी, सीना 81 सेमी, वज़न कम से कम 50 किग्रा। महिला: लंबाई 157 सेमी, वज़न कम से कम 46 किग्रा।' },
      ref: { en: '2026 notice, Appendix V(A)', hi: '2026 की सूचना, परिशिष्ट V(A)' },
      url: notice,
    },
    {
      label: { en: 'Age and education (2026)', hi: 'आयु और शिक्षा (2026)' },
      value: { en: '20 to 25 years on 1 August 2026 (born between 2 August 2001 and 1 August 2006), with relaxation for some categories. A bachelor\'s degree from a recognised university.', hi: '1 अगस्त 2026 को 20 से 25 वर्ष (जन्म 2 अगस्त 2001 से 1 अगस्त 2006 के बीच), कुछ वर्गों को छूट के साथ। मान्यता प्राप्त विश्वविद्यालय से स्नातक डिग्री।' },
      ref: { en: '2026 notice, para 4(III) and 4(IV)', hi: '2026 की सूचना, पैरा 4(III) और 4(IV)' },
      url: notice,
    },
    {
      label: { en: 'Vacancies and date (2026)', hi: 'रिक्तियाँ और तारीख़ (2026)' },
      value: { en: '349 in all: BSF 108, CRPF 106, CISF 70, SSB 53, ITBP 12. Written exam on 19 July 2026.', hi: 'कुल 349: BSF 108, CRPF 106, CISF 70, SSB 53, ITBP 12। लिखित परीक्षा 19 जुलाई 2026 को।' },
      ref: { en: '2026 notice, page 4', hi: '2026 की सूचना, पेज 4' },
      url: notice,
    },
  ],
  syllabus: [
    {
      name: { en: 'Paper I: General Ability and Intelligence', hi: 'प्रश्नपत्र I: सामान्य योग्यता और बुद्धिमत्ता' },
      topics: {
        en: ['General Mental Ability', 'General Science', 'Current Events of National and International Importance', 'Indian Polity and Economy', 'History of India', 'Indian and World Geography'],
        hi: ['सामान्य मानसिक योग्यता', 'सामान्य विज्ञान', 'राष्ट्रीय और अंतरराष्ट्रीय महत्व की समसामयिक घटनाएँ', 'भारतीय राजव्यवस्था और अर्थव्यवस्था', 'भारत का इतिहास', 'भारत और विश्व का भूगोल'],
      },
    },
  ],
  syllabusSource: { name: 'UPSC, CAPF (ACs) 2026 notice, Appendix I(B)', url: notice },
  notConfirmed: {
    en: [
      'The marks for each question in Paper I: the notice gives 250 marks and the booklet gives 125 questions, but neither states the marks per question.',
      'The pay level of an Assistant Commandant: not stated in the notice.',
    ],
    hi: [
      'प्रश्नपत्र I में हर प्रश्न के अंक: सूचना में 250 अंक और पुस्तिका में 125 प्रश्न दिए हैं, पर किसी में भी प्रति प्रश्न अंक नहीं लिखे।',
      'सहायक कमांडेंट का वेतन स्तर: सूचना में नहीं लिखा है।',
    ],
  },
  intro: {
    en: [
      'The CAPF (Assistant Commandants) exam, held by UPSC, recruits officers for the BSF, CRPF, CISF, ITBP and SSB. The 2026 notice listed 349 vacancies, with the written exam on 19 July 2026.',
      'Paper I is objective (125 questions, 250 marks, 2 hours) and covers mental ability, science, current events, polity, economy, history and geography. Paper II (200 marks, 3 hours) is a written essay and comprehension paper. Then come physical tests and an interview of 150 marks.',
    ],
    hi: [
      'CAPF (सहायक कमांडेंट) परीक्षा UPSC कराता है। इससे BSF, CRPF, CISF, ITBP और SSB में अधिकारी भर्ती होते हैं। 2026 की सूचना में 349 रिक्तियाँ थीं और लिखित परीक्षा 19 जुलाई 2026 को थी।',
      'प्रश्नपत्र I वस्तुनिष्ठ (125 प्रश्न, 250 अंक, 2 घंटे) है और इसमें मानसिक योग्यता, विज्ञान, समसामयिक घटनाएँ, राजव्यवस्था, अर्थव्यवस्था, इतिहास और भूगोल आते हैं। प्रश्नपत्र II (200 अंक, 3 घंटे) निबंध और बोधगम्यता का लिखित प्रश्नपत्र है। इसके बाद शारीरिक परीक्षा और 150 अंकों का इंटरव्यू होता है।',
    ],
  },
  prepTips: {
    en: [
      'Use the reasoning, science and general awareness sets here for Paper I, and go deeper into polity, economy and modern history from standard books.',
      'Practise writing: an essay and a précis every week for Paper II, because it is not multiple choice.',
      'Start running early: the 800 m must be done in 3 min 45 sec for men and 4 min 45 sec for women in the 2026 notice.',
      'Because a wrong answer in Paper I costs one third of the marks, answer only when you can rule out most options.',
    ],
    hi: [
      'प्रश्नपत्र I के लिए यहाँ के रीज़निंग, विज्ञान और सामान्य जागरूकता सेट करें, और राजव्यवस्था, अर्थव्यवस्था और आधुनिक इतिहास मानक किताबों से गहराई से पढ़ें।',
      'लिखने का अभ्यास करें: प्रश्नपत्र II के लिए हर हफ़्ते एक निबंध और एक सार लेखन, क्योंकि यह बहुविकल्पीय नहीं है।',
      'दौड़ की तैयारी जल्दी शुरू करें: 2026 की सूचना में 800 मीटर पुरुषों को 3 मिनट 45 सेकंड में और महिलाओं को 4 मिनट 45 सेकंड में पूरी करनी है।',
      'प्रश्नपत्र I में गलत उत्तर पर एक-तिहाई अंक कटते हैं, इसलिए तभी उत्तर दें जब ज़्यादातर विकल्प हटा सकें।',
    ],
  },
};
