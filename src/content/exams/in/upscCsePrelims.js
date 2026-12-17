// Exam pack: UPSC Civil Services (Preliminary) Examination, from the CSE 2026 notice.
const notice = 'https://www.upsc.gov.in/uploads/2026/05/Civil-Services-Preliminary-Examination-2026-Notice-E.pdf';
const papers = 'https://www.upsc.gov.in/exam-documents/question-papers/';

export default {
  id: 'upsc-cse-prelims',
  country: 'in',
  group: 'upsc',
  name: { en: 'UPSC Civil Services Prelims', hi: 'UPSC सिविल सेवा प्रारंभिक' },
  fullName: { en: 'UPSC Civil Services (Preliminary) Examination (IAS, IFS, IPS and other services)', hi: 'UPSC सिविल सेवा (प्रारंभिक) परीक्षा (IAS, IFS, IPS और अन्य सेवाएँ)' },
  // Question counts come from UPSC's 2026 question booklets, but the marks per question are not stated, and Paper II is a reasoning and comprehension paper our banks do not fully cover, so there is no mock test.
  patternConfirmed: false,
  minutes: 120,
  marksPerQuestion: null,
  totalMarks: 400,
  negative: { value: null, label: { en: 'one third of the question\'s marks for a wrong answer', hi: 'गलत उत्तर पर उस प्रश्न के अंकों का एक-तिहाई' } },
  sections: [
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'Paper I: General Studies (200 marks, 2 hours)', hi: 'प्रश्नपत्र I: सामान्य अध्ययन (200 अंक, 2 घंटे)' }, questions: 100 },
    { subject: 'reasoning', name: { en: 'Paper II: qualifying, 33% needed (200 marks, 2 hours)', hi: 'प्रश्नपत्र II: क्वालिफ़ाइंग, 33% ज़रूरी (200 अंक, 2 घंटे)' }, questions: 80 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'UPSC, Civil Services Examination 2026 notice (Notice No. 05/2026-CSE, 04.02.2026), Appendix I', url: notice },
  official: { name: { en: 'Union Public Service Commission, upsc.gov.in', hi: 'संघ लोक सेवा आयोग, upsc.gov.in' }, url: 'https://upsc.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Questions per paper (2026 booklets)', hi: 'हर प्रश्नपत्र में प्रश्न (2026 की प्रश्न पुस्तिकाएँ)' },
      value: { en: 'The CSE (Preliminary) 2026 booklets on the UPSC website: General Studies Paper I has 100 items and Paper II has 80 items, each 2 hours and 200 marks.', hi: 'UPSC की वेबसाइट पर CSE (प्रारंभिक) 2026 की पुस्तिकाएँ: सामान्य अध्ययन प्रश्नपत्र I में 100 प्रश्न और प्रश्नपत्र II में 80 प्रश्न, हर एक 2 घंटे और 200 अंक का।' },
      ref: { en: 'UPSC question papers page, CSE (Preliminary) 2026 booklets, cover pages (uploaded 25.05.2026)', hi: 'UPSC प्रश्न पत्र पेज, CSE (प्रारंभिक) 2026 की पुस्तिकाएँ, पहले पेज (25.05.2026 को अपलोड)' },
      url: papers,
    },
    {
      label: { en: 'Prelims (2026 notice)', hi: 'प्रारंभिक परीक्षा (2026 की सूचना)' },
      value: { en: 'Two objective papers of 200 marks and 2 hours each. Paper II only needs 33% to qualify. Prelims is a screening test: its marks do not count in the final merit.', hi: 'दो वस्तुनिष्ठ प्रश्नपत्र, हर एक 200 अंक और 2 घंटे का। प्रश्नपत्र II में केवल 33% अंक लाकर पास होना है। प्रारंभिक परीक्षा केवल छँटनी के लिए है: इसके अंक अंतिम मेरिट में नहीं जुड़ते।' },
      ref: { en: '2026 notice, Appendix I, sections I and II', hi: '2026 की सूचना, परिशिष्ट I, खंड I और II' },
      url: notice,
    },
    {
      label: { en: 'Negative marking', hi: 'नेगेटिव मार्किंग' },
      value: { en: 'One third of the marks of a question is cut for each wrong answer. Marking more than one answer counts as wrong. A blank question loses nothing.', hi: 'हर गलत उत्तर पर उस प्रश्न के अंकों का एक-तिहाई कटता है। एक से ज़्यादा उत्तर देना गलत माना जाता है। खाली छोड़े प्रश्न पर कोई अंक नहीं कटता।' },
      ref: { en: '2026 notice, Appendix I', hi: '2026 की सूचना, परिशिष्ट I' },
      url: notice,
    },
    {
      label: { en: 'Mains and interview', hi: 'मुख्य परीक्षा और इंटरव्यू' },
      value: { en: 'Two qualifying language papers of 300 marks each, then seven merit papers of 250 marks each (Essay, four General Studies papers, two optional papers) = 1750 marks, and an interview of 275 marks. Total 2025 marks.', hi: '300-300 अंकों के दो क्वालिफ़ाइंग भाषा प्रश्नपत्र, फिर 250-250 अंकों के सात मेरिट प्रश्नपत्र (निबंध, सामान्य अध्ययन के चार प्रश्नपत्र, वैकल्पिक विषय के दो प्रश्नपत्र) = 1750 अंक, और 275 अंकों का इंटरव्यू। कुल 2025 अंक।' },
      ref: { en: '2026 notice, Appendix I, section II.B', hi: '2026 की सूचना, परिशिष्ट I, खंड II.B' },
      url: notice,
    },
    {
      label: { en: 'Age (CSE 2026)', hi: 'आयु (CSE 2026)' },
      value: { en: '21 to 32 years on 1 August 2026 (born between 2 August 1994 and 1 August 2005), with relaxation for some categories.', hi: '1 अगस्त 2026 को 21 से 32 वर्ष (जन्म 2 अगस्त 1994 से 1 अगस्त 2005 के बीच), कुछ वर्गों को छूट के साथ।' },
      ref: { en: '2026 notice, section 3(II)', hi: '2026 की सूचना, खंड 3(II)' },
      url: notice,
    },
    {
      label: { en: 'Education and attempts', hi: 'शिक्षा और प्रयास' },
      value: { en: 'A graduate degree from a recognised university. Six attempts for general candidates, nine for OBC, unlimited for SC/ST, with relaxation for PwBD candidates.', hi: 'मान्यता प्राप्त विश्वविद्यालय से स्नातक डिग्री। सामान्य उम्मीदवारों के लिए छह प्रयास, OBC के लिए नौ, SC/ST के लिए असीमित, और PwBD उम्मीदवारों के लिए छूट।' },
      ref: { en: '2026 notice, sections 3(III) and 3(IV)', hi: '2026 की सूचना, खंड 3(III) और 3(IV)' },
      url: notice,
    },
    {
      label: { en: 'Vacancies and date (CSE 2026)', hi: 'रिक्तियाँ और तारीख़ (CSE 2026)' },
      value: { en: 'About 933 vacancies in 23 services. Prelims was held on 24 May 2026.', hi: '23 सेवाओं में लगभग 933 रिक्तियाँ। प्रारंभिक परीक्षा 24 मई 2026 को हुई।' },
      ref: { en: '2026 notice, opening pages', hi: '2026 की सूचना, शुरुआती पेज' },
      url: notice,
    },
  ],
  syllabus: [
    {
      name: { en: 'Paper I: General Studies', hi: 'प्रश्नपत्र I: सामान्य अध्ययन' },
      topics: {
        en: ['Current events of national and international importance', 'History of India and Indian National Movement', 'Indian and World Geography: physical, social and economic geography of India and the world', 'Indian Polity and Governance: Constitution, political system, Panchayati Raj, public policy, rights issues', 'Economic and Social Development: sustainable development, poverty, inclusion, demographics, social sector initiatives', 'General issues on environmental ecology, bio-diversity and climate change that do not need subject specialisation', 'General Science'],
        hi: ['राष्ट्रीय और अंतरराष्ट्रीय महत्व की समसामयिक घटनाएँ', 'भारत का इतिहास और भारतीय राष्ट्रीय आंदोलन', 'भारत और विश्व का भूगोल: भारत और विश्व का भौतिक, सामाजिक और आर्थिक भूगोल', 'भारतीय राजव्यवस्था और शासन: संविधान, राजनीतिक प्रणाली, पंचायती राज, लोक नीति, अधिकारों से जुड़े मुद्दे', 'आर्थिक और सामाजिक विकास: सतत विकास, गरीबी, समावेशन, जनसांख्यिकी, सामाजिक क्षेत्र की पहलें', 'पर्यावरण पारिस्थितिकी, जैव विविधता और जलवायु परिवर्तन के सामान्य मुद्दे, जिनके लिए विषय की विशेषज्ञता ज़रूरी नहीं', 'सामान्य विज्ञान'],
      },
    },
    {
      name: { en: 'Paper II (qualifying)', hi: 'प्रश्नपत्र II (क्वालिफ़ाइंग)' },
      topics: {
        en: ['Comprehension', 'Interpersonal skills including communication skills', 'Logical reasoning and analytical ability', 'Decision making and problem solving', 'General mental ability', 'Basic numeracy (numbers and their relations, orders of magnitude) and data interpretation (charts, graphs, tables, data sufficiency), class X level'],
        hi: ['बोधगम्यता', 'संचार कौशल सहित अंतर-वैयक्तिक कौशल', 'तार्किक कौशल और विश्लेषणात्मक क्षमता', 'निर्णय लेना और समस्या समाधान', 'सामान्य मानसिक योग्यता', 'आधारभूत संख्यनन (संख्याएँ और उनके संबंध, विस्तार क्रम) और आँकड़ों का निर्वचन (चार्ट, ग्राफ़, तालिका, आँकड़ों की पर्याप्तता), कक्षा 10 का स्तर'],
      },
    },
  ],
  syllabusSource: { name: 'UPSC, CSE 2026 notice, Appendix I, section III, Part A', url: notice },
  notConfirmed: {
    en: [
      'The marks for each question: the notice gives 200 marks per paper and the booklets give the number of questions, but neither states the marks per question.',
      'The CSE 2027 notice: not yet on the UPSC active exams page when we checked.',
    ],
    hi: [
      'हर प्रश्न के अंक: सूचना में हर प्रश्नपत्र के 200 अंक और पुस्तिकाओं में प्रश्नों की संख्या दी है, पर किसी में भी प्रति प्रश्न अंक नहीं लिखे।',
      'CSE 2027 की सूचना: जाँच के समय UPSC के सक्रिय परीक्षा पेज पर नहीं थी।',
    ],
  },
  intro: {
    en: [
      'The Civil Services Examination, held by UPSC, recruits for the IAS, IFS, IPS and other central services. The 2026 notice listed about 933 vacancies in 23 services. The exam has three stages: prelims, mains and interview.',
      'Prelims has two objective papers of 200 marks each: Paper I with 100 questions and Paper II with 80. Paper I (General Studies) decides who goes to mains, while Paper II only needs 33% to qualify. A wrong answer costs one third of the question\'s marks.',
    ],
    hi: [
      'सिविल सेवा परीक्षा UPSC कराता है। इससे IAS, IFS, IPS और दूसरी केंद्रीय सेवाओं में भर्ती होती है। 2026 की सूचना में 23 सेवाओं में लगभग 933 रिक्तियाँ थीं। परीक्षा के तीन चरण हैं: प्रारंभिक, मुख्य और इंटरव्यू।',
      'प्रारंभिक परीक्षा में 200-200 अंकों के दो वस्तुनिष्ठ प्रश्नपत्र होते हैं: प्रश्नपत्र I में 100 प्रश्न और प्रश्नपत्र II में 80। प्रश्नपत्र I (सामान्य अध्ययन) से तय होता है कि मुख्य परीक्षा में कौन जाएगा, जबकि प्रश्नपत्र II में केवल 33% लाना है। गलत उत्तर पर प्रश्न के अंकों का एक-तिहाई कटता है।',
    ],
  },
  prepTips: {
    en: [
      'The general awareness and science sets on this site cover basic facts only; Paper I needs deeper study of polity, economy, history, geography and environment from standard books and NCERTs.',
      'Do not ignore Paper II: if you score below 33% there, Paper I is not counted for you.',
      'The reasoning and class 10 maths sets here help with the numeracy and reasoning part of Paper II.',
      'Read a newspaper daily and keep short notes on current events.',
    ],
    hi: [
      'इस साइट के सामान्य जागरूकता और विज्ञान सेट केवल बुनियादी तथ्य देते हैं; प्रश्नपत्र I के लिए राजव्यवस्था, अर्थव्यवस्था, इतिहास, भूगोल और पर्यावरण को मानक किताबों और NCERT से गहराई से पढ़ें।',
      'प्रश्नपत्र II को हल्के में न लें: उसमें 33% से कम आने पर आपका प्रश्नपत्र I नहीं गिना जाता।',
      'यहाँ के रीज़निंग और कक्षा 10 के गणित सेट प्रश्नपत्र II के संख्या और तर्क वाले भाग में मदद करते हैं।',
      'रोज़ अख़बार पढ़ें और समसामयिक घटनाओं के छोटे नोट्स बनाएँ।',
    ],
  },
};
