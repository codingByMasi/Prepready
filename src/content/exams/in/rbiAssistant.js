// Exam pack: RBI Assistant preliminary exam, from the RBI Assistant Panel Year 2025 advertisement (February 2026).
const notice = 'https://www.rbi.org.in/Scripts/BS_ViewContent.aspx?Id=4912';
const handout = 'https://rbidocs.rbi.org.in/rdocs/content/pdfs/01HandoutEnglish02042026.pdf';

export default {
  id: 'rbi-assistant',
  country: 'in',
  group: 'banking',
  name: { en: 'RBI Assistant', hi: 'RBI सहायक' },
  fullName: { en: 'Reserve Bank of India Assistant, preliminary exam', hi: 'भारतीय रिज़र्व बैंक सहायक, प्रारंभिक परीक्षा' },
  minutes: 60,
  marksPerQuestion: 1,
  negative: { value: 0.25, label: { en: '−0.25 mark (1/4th of the mark)', hi: '−0.25 अंक (अंक का 1/4)' } },
  sections: [
    { subject: 'english', name: { en: 'English Language', hi: 'अंग्रेज़ी भाषा' }, questions: 30 },
    { subject: 'maths', name: { en: 'Numerical Ability', hi: 'संख्यात्मक योग्यता (Numerical Ability)' }, questions: 35 },
    { subject: 'reasoning', name: { en: 'Reasoning Ability', hi: 'तर्कशक्ति (Reasoning Ability)' }, questions: 35 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'RBI, Recruitment for the post of Assistant, Panel Year 2025 (advertisement of 16.02.2026), para 3', url: notice },
  official: { name: { en: 'Reserve Bank of India, rbi.org.in', hi: 'भारतीय रिज़र्व बैंक, rbi.org.in' }, url: 'https://www.rbi.org.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Notice read', hi: 'पढ़ी गई विज्ञप्ति' },
      value: { en: 'Assistant, Panel Year 2025: 650 posts (one of them a backlog post). Preliminary exam on 11 April 2026 and main exam on 7 June 2026 (tentative dates in the notice).', hi: 'सहायक, पैनल वर्ष 2025: 650 पद (इनमें एक बैकलॉग पद)। प्रारंभिक परीक्षा 11 अप्रैल 2026 और मुख्य परीक्षा 7 जून 2026 (विज्ञप्ति में संभावित तारीख़ें)।' },
      ref: { en: '2025 panel notice, para 1.1 and important dates', hi: 'पैनल वर्ष 2025 विज्ञप्ति, पैरा 1.1 और महत्वपूर्ण तारीख़ें' },
      url: notice,
    },
    {
      label: { en: 'Age', hi: 'आयु' },
      value: { en: '20 to 28 years on 01.02.2026 (born 02.02.1998 to 01.02.2006), with relaxation for some categories.', hi: '01.02.2026 को 20 से 28 वर्ष (जन्म 02.02.1998 से 01.02.2006), कुछ वर्गों को छूट।' },
      ref: { en: '2025 panel notice, para 2.2', hi: 'पैनल वर्ष 2025 विज्ञप्ति, पैरा 2.2' },
      url: notice,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: { en: 'A bachelor\'s degree in any discipline with at least 50% marks (pass class for SC/ST/PwBD), and knowledge of word processing on a PC. You must also know the language of the state of the recruiting office.', hi: 'किसी भी विषय में कम से कम 50% अंकों के साथ स्नातक (SC/ST/PwBD के लिए पास श्रेणी), और कंप्यूटर पर वर्ड प्रोसेसिंग का ज्ञान। भर्ती कार्यालय वाले राज्य की भाषा भी आनी चाहिए।' },
      ref: { en: '2025 panel notice, para 2.3', hi: 'पैनल वर्ष 2025 विज्ञप्ति, पैरा 2.3' },
      url: notice,
    },
    {
      label: { en: 'Selection stages', hi: 'चयन के चरण' },
      value: { en: 'Preliminary exam, then main exam (200 questions, 200 marks, 135 minutes: Reasoning, English Language, Numerical Ability, General Awareness and Computer Knowledge, 40 each), then the Language Proficiency Test (LPT) in the state language. The LPT is compulsory.', hi: 'प्रारंभिक परीक्षा, फिर मुख्य परीक्षा (200 प्रश्न, 200 अंक, 135 मिनट: रीज़निंग, अंग्रेज़ी भाषा, संख्यात्मक योग्यता, सामान्य जागरूकता और कंप्यूटर ज्ञान, हर एक के 40), फिर राज्य की भाषा में भाषा प्रवीणता परीक्षा (LPT)। LPT अनिवार्य है।' },
      ref: { en: '2025 panel notice, para 3 (I, II, III) and notes 9 and 10', hi: 'पैनल वर्ष 2025 विज्ञप्ति, पैरा 3 (I, II, III) और नोट 9 व 10' },
      url: notice,
    },
    {
      label: { en: 'Qualifying', hi: 'पास होने की शर्त' },
      value: { en: 'You must qualify in each test of the objective exam separately. The LPT call is based on the aggregate marks of the main exam.', hi: 'वस्तुनिष्ठ परीक्षा के हर भाग में अलग-अलग पास होना ज़रूरी है। LPT के लिए बुलावा मुख्य परीक्षा के कुल अंकों पर होता है।' },
      ref: { en: '2025 panel notice, para 3, notes 2, 3 and 9', hi: 'पैनल वर्ष 2025 विज्ञप्ति, पैरा 3, नोट 2, 3 और 9' },
      url: notice,
    },
    {
      label: { en: 'Information handout (April 2026)', hi: 'सूचना पुस्तिका (अप्रैल 2026)' },
      value: { en: 'The RBI handout for the Panel Year 2025 prelims (on 11 and 13 April 2026) gives the same pattern: English Language 30, Numerical Ability 35 and Reasoning Ability 35 questions, 20 minutes each, five options per question, and 1/4th of the mark cut for each wrong answer.', hi: 'पैनल वर्ष 2025 की प्रारंभिक परीक्षा (11 और 13 अप्रैल 2026) की RBI सूचना पुस्तिका में यही पैटर्न है: अंग्रेज़ी भाषा 30, संख्यात्मक योग्यता 35 और तर्कशक्ति 35 प्रश्न, हर भाग 20 मिनट, हर प्रश्न के पाँच विकल्प, और हर गलत उत्तर पर अंक का 1/4 कटता है।' },
      ref: { en: 'Prelims information handout (02.04.2026), pages 1 and 2', hi: 'प्रारंभिक परीक्षा सूचना पुस्तिका (02.04.2026), पेज 1 और 2' },
      url: handout,
    },
  ],
  pay: [
    {
      label: { en: 'Assistant', hi: 'सहायक' },
      value: { en: 'Starting basic pay ₹29,000 a month; initial gross pay about ₹58,514 a month without HRA.', hi: 'शुरुआती मूल वेतन ₹29,000 प्रति माह; HRA के बिना शुरुआती कुल वेतन लगभग ₹58,514 प्रति माह।' },
      ref: { en: '2025 panel notice, para 5.1', hi: 'पैनल वर्ष 2025 विज्ञप्ति, पैरा 5.1' },
      url: notice,
    },
  ],
  intro: {
    en: [
      'RBI Assistant is the Reserve Bank of India exam for Assistants in its offices. The preliminary exam has 100 questions for 100 marks in 60 minutes: English Language 30, Numerical Ability 35 and Reasoning Ability 35, each with 20 minutes.',
      'A wrong answer costs 1/4th of the mark. After the main exam you also take a test in the official or local language of the state you applied for.',
    ],
    hi: [
      'RBI सहायक भारतीय रिज़र्व बैंक के कार्यालयों में सहायक पद की भर्ती परीक्षा है। प्रारंभिक परीक्षा में 60 मिनट में 100 अंक के 100 प्रश्न होते हैं: अंग्रेज़ी भाषा 30, संख्यात्मक योग्यता 35 और तर्कशक्ति 35, हर भाग के लिए 20 मिनट।',
      'गलत उत्तर पर अंक का 1/4 कटता है। मुख्य परीक्षा के बाद जिस राज्य के लिए आवेदन किया है, उसकी राजभाषा या स्थानीय भाषा की परीक्षा भी देनी होती है।',
    ],
  },
  prepTips: {
    en: [
      'You must pass every section of the prelims on its own, so do not leave English or reasoning weak.',
      'Practise 35 maths questions in 20 minutes; the section timer does not wait.',
      'The main exam adds General Awareness and Computer Knowledge (40 questions each): start reading for them early.',
    ],
    hi: [
      'प्रारंभिक परीक्षा का हर भाग अलग से पास करना होता है, इसलिए अंग्रेज़ी या रीज़निंग को कमज़ोर न छोड़ें।',
      '20 मिनट में गणित के 35 प्रश्न करने का अभ्यास करें; भाग का टाइमर रुकता नहीं।',
      'मुख्य परीक्षा में सामान्य जागरूकता और कंप्यूटर ज्ञान भी आते हैं (हर एक के 40 प्रश्न): इनकी पढ़ाई जल्दी शुरू करें।',
    ],
  },
};
