// Exam pack: SBI Junior Associates (Customer Support and Sales), the SBI Clerk preliminary exam, from SBI's 2026-27 notices we could read.
const handout2026 = 'https://sbi.bank.in/webfiles/uploads/files_2627/09/SBI_JA-Customer_Support_Sales-IH_Pre-2026-27_Eng.pdf';
const advt2026 = 'https://sbi.bank.in/webfiles/uploads/files_2627/08/JA_2026_Backlog_Detailed_Advt_ENG.pdf';
export default {
  id: 'sbi-clerk',
  country: 'in',
  group: 'banking',
  name: { en: 'SBI Clerk', hi: 'SBI क्लर्क' },
  fullName: { en: 'SBI Junior Associates (Customer Support and Sales), preliminary exam', hi: 'SBI जूनियर एसोसिएट (ग्राहक सहायता और बिक्री), प्रारंभिक परीक्षा' },
  minutes: 60,
  marksPerQuestion: 1,
  negative: { value: 0.25, label: { en: '−0.25 mark (one fourth of the mark)', hi: '−0.25 अंक (अंक का एक-चौथाई)' } },
  sections: [
    { subject: 'english', name: { en: 'English Language', hi: 'अंग्रेज़ी भाषा' }, questions: 30, minutes: 20 },
    { subject: 'maths', name: { en: 'Numerical Ability', hi: 'संख्यात्मक योग्यता (Numerical Ability)' }, questions: 35, minutes: 20 },
    { subject: 'reasoning', name: { en: 'Reasoning Ability', hi: 'तर्कशक्ति (Reasoning Ability)' }, questions: 35, minutes: 20 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'SBI information handout for the Junior Associates preliminary exam, advertisement CRPD/CR/2026-27/17 (2026); same table in the special drive advertisement CRPD/CR/SPLDRIVE/2026-27/16 (07.08.2026)', url: handout2026 },
  official: { name: { en: 'State Bank of India careers, sbi.bank.in', hi: 'भारतीय स्टेट बैंक करियर, sbi.bank.in' }, url: 'https://sbi.bank.in/web/careers/current-openings' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Notices read (2026)', hi: 'पढ़ी गई विज्ञप्तियाँ (2026)' },
      value: { en: 'The 2026-27 regular round, advertisement CRPD/CR/2026-27/17 (published in Employment News of 29.08.2026), through its preliminary exam handout; and the special drive for SC/ST/OBC backlog posts, advertisement CRPD/CR/SPLDRIVE/2026-27/16 of 07.08.2026, 1,538 posts (SC 207, ST 1,219, OBC 112).', hi: '2026-27 की नियमित भर्ती, विज्ञापन CRPD/CR/2026-27/17 (29.08.2026 के रोज़गार समाचार में प्रकाशित), उसकी प्रारंभिक परीक्षा सूचना पुस्तिका से; और SC/ST/OBC बैकलॉग पदों का विशेष अभियान, 07.08.2026 का विज्ञापन CRPD/CR/SPLDRIVE/2026-27/16, 1,538 पद (SC 207, ST 1,219, OBC 112)।' },
      ref: { en: '2026 preliminary exam handout, first page; 2026 special drive advertisement, cover page and vacancy table', hi: '2026 प्रारंभिक परीक्षा सूचना पुस्तिका, पहला पेज; 2026 विशेष अभियान विज्ञापन, पहला पेज और रिक्ति तालिका' },
      url: handout2026,
    },
    {
      label: { en: 'Age (2026 notice)', hi: 'आयु (2026 की विज्ञप्ति)' },
      value: { en: '20 to 28 years on 01.04.2026 (born 02.04.1998 to 01.04.2006), with relaxation for some categories.', hi: '01.04.2026 को 20 से 28 वर्ष (जन्म 02.04.1998 से 01.04.2006), कुछ वर्गों को छूट।' },
      ref: { en: '2026 special drive advertisement, age limit', hi: '2026 विशेष अभियान विज्ञापन, आयु सीमा' },
      url: advt2026,
    },
    {
      label: { en: 'Education (2026 notice)', hi: 'शिक्षा (2026 की विज्ञप्ति)' },
      value: { en: 'Graduation in any discipline from a recognised university, passed by 31.12.2026. Final year students may apply provisionally.', hi: 'किसी मान्यता प्राप्त विश्वविद्यालय से किसी भी विषय में स्नातक, 31.12.2026 तक पास। अंतिम वर्ष के छात्र अस्थायी रूप से आवेदन कर सकते हैं।' },
      ref: { en: '2026 special drive advertisement, educational qualification', hi: '2026 विशेष अभियान विज्ञापन, शैक्षिक योग्यता' },
      url: advt2026,
    },
    {
      label: { en: 'Preliminary exam languages', hi: 'प्रारंभिक परीक्षा की भाषा' },
      value: { en: 'Each question has 5 options. The English test is in English; Numerical Ability and Reasoning Ability are in English, Hindi and the language of the state you apply for.', hi: 'हर प्रश्न के 5 विकल्प होते हैं। अंग्रेज़ी का टेस्ट अंग्रेज़ी में होता है; संख्यात्मक योग्यता और तर्कशक्ति अंग्रेज़ी, हिंदी और जिस राज्य के लिए आवेदन किया है उसकी भाषा में होते हैं।' },
      ref: { en: '2026 preliminary exam handout, test table', hi: '2026 प्रारंभिक परीक्षा सूचना पुस्तिका, टेस्ट तालिका' },
      url: handout2026,
    },
    {
      label: { en: 'Main exam', hi: 'मुख्य परीक्षा' },
      value: { en: '190 questions, 200 marks, 2 hours 40 minutes: General/Financial Awareness 50 (50 marks, 35 min), General English 40 (40 marks, 35 min), Quantitative Aptitude 50 (50 marks, 45 min), Reasoning Ability and Computer Aptitude 50 (60 marks, 45 min). A wrong answer costs one fourth of the mark. Only main exam marks count for the final list.', hi: '190 प्रश्न, 200 अंक, 2 घंटे 40 मिनट: सामान्य/वित्तीय जागरूकता 50 (50 अंक, 35 मिनट), सामान्य अंग्रेज़ी 40 (40 अंक, 35 मिनट), संख्यात्मक अभियोग्यता 50 (50 अंक, 45 मिनट), तर्कशक्ति और कंप्यूटर अभियोग्यता 50 (60 अंक, 45 मिनट)। गलत उत्तर पर अंक का एक-चौथाई कटता है। अंतिम सूची में सिर्फ़ मुख्य परीक्षा के अंक गिने जाते हैं।' },
      ref: { en: '2026 special drive advertisement, Phase II table', hi: '2026 विशेष अभियान विज्ञापन, चरण II तालिका' },
      url: advt2026,
    },
    {
      label: { en: 'Local language test', hi: 'स्थानीय भाषा परीक्षा' },
      value: { en: 'After provisional selection and before joining, a test of the local language you chose: non-verbal objective 15 marks, subjective 15 marks and verbal 20 marks. Having studied that language in Class 10 or 12 exempts you. Those who fail are not appointed.', hi: 'अस्थायी चयन के बाद और ज्वाइनिंग से पहले, चुनी गई स्थानीय भाषा की परीक्षा: गैर-मौखिक वस्तुनिष्ठ 15 अंक, व्यक्तिपरक 15 अंक और मौखिक 20 अंक। 10वीं या 12वीं में वह भाषा पढ़ी हो तो छूट मिलती है। जो पास नहीं होते, उनकी नियुक्ति नहीं होती।' },
      ref: { en: '2026 special drive advertisement, test of specified opted local language', hi: '2026 विशेष अभियान विज्ञापन, चुनी गई स्थानीय भाषा की परीक्षा' },
      url: advt2026,
    },
  ],
  pay: [
    {
      label: { en: 'Junior Associate (2026 notice)', hi: 'जूनियर एसोसिएट (2026 की विज्ञप्ति)' },
      value: { en: 'Starting basic pay ₹26,730 (with two advance increments for graduates), in the scale ₹24,050 to ₹64,480. The notice puts total pay at about ₹46,000 a month in Mumbai at the start.', hi: 'शुरुआती मूल वेतन ₹26,730 (स्नातकों को दो अग्रिम वेतन वृद्धि सहित), वेतनमान ₹24,050 से ₹64,480। विज्ञप्ति के अनुसार मुंबई में शुरुआत में कुल वेतन लगभग ₹46,000 प्रति माह है।' },
      ref: { en: '2026 special drive advertisement, pay', hi: '2026 विशेष अभियान विज्ञापन, वेतन' },
      url: advt2026,
    },
  ],
  notConfirmed: {
    en: [
      'The number of posts and the dates of the 2026-27 regular round (CRPD/CR/2026-27/17): its full advertisement could not be opened.',
      'The main exam date of the 2026-27 rounds: the main exam handouts could not be opened.',
    ],
    hi: [
      '2026-27 की नियमित भर्ती (CRPD/CR/2026-27/17) के पदों की संख्या और तिथियाँ: उसका पूरा विज्ञापन खुल नहीं पाया।',
      '2026-27 की भर्तियों की मुख्य परीक्षा की तिथि: मुख्य परीक्षा की सूचना पुस्तिकाएँ खुल नहीं पाईं।',
    ],
  },
  intro: {
    en: [
      'SBI Clerk is the common name for the State Bank of India exam for Junior Associates (Customer Support and Sales). The preliminary exam has 100 questions for 100 marks in one hour: English Language 30, Numerical Ability 35 and Reasoning Ability 35, each with 20 minutes.',
      'A wrong answer costs one fourth of the mark. Those who pass the prelims take a 200-mark main exam, and the selected candidates also take a test of the local language they chose.',
    ],
    hi: [
      'SBI क्लर्क भारतीय स्टेट बैंक की जूनियर एसोसिएट (ग्राहक सहायता और बिक्री) भर्ती परीक्षा का आम नाम है। प्रारंभिक परीक्षा में एक घंटे में 100 अंक के 100 प्रश्न होते हैं: अंग्रेज़ी भाषा 30, संख्यात्मक योग्यता 35 और तर्कशक्ति 35, हर भाग के लिए 20 मिनट।',
      'गलत उत्तर पर उस प्रश्न के अंक का एक-चौथाई कटता है। प्रारंभिक परीक्षा पास करने वाले 200 अंक की मुख्य परीक्षा देते हैं, और चुने गए उम्मीदवार अपनी चुनी स्थानीय भाषा की परीक्षा भी देते हैं।',
    ],
  },
  prepTips: {
    en: [
      'Each section has its own 20 minutes: practise maths and reasoning sets of 35 questions in 20 minutes.',
      'Only the main exam decides the merit list, so add general and financial awareness to your daily reading early.',
      'If you plan to apply in another state, check that you can pass the test of that state\'s language.',
    ],
    hi: [
      'हर भाग के अपने 20 मिनट हैं: गणित और रीज़निंग के 35 प्रश्न 20 मिनट में करने का अभ्यास करें।',
      'मेरिट सूची सिर्फ़ मुख्य परीक्षा से बनती है, इसलिए सामान्य और वित्तीय जागरूकता को जल्दी से रोज़ की पढ़ाई में जोड़ें।',
      'अगर दूसरे राज्य के लिए आवेदन करना है, तो देख लें कि उस राज्य की भाषा की परीक्षा पास कर सकेंगे।',
    ],
  },
};
