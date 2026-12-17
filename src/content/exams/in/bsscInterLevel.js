// Exam pack: BSSC 2nd Inter Level Combined Competitive Exam (Advt. 02/23(A)) preliminary exam, Bihar (guide only).
const advt = 'https://bssc.bihar.gov.in/Advertisement/02_23A_Advt.pdf';

export default {
  id: 'bssc-inter-level',
  country: 'in',
  group: 'state',
  state: 'bihar',
  name: { en: 'BSSC Inter Level', hi: 'BSSC इंटर स्तरीय' },
  fullName: {
    en: 'Bihar Staff Selection Commission, 2nd Inter Level Combined Competitive Examination (Advt. 02/23(A)), preliminary exam',
    hi: 'बिहार कर्मचारी चयन आयोग, द्वितीय इंटर स्तरीय संयुक्त प्रतियोगिता परीक्षा (विज्ञापन 02/23(A)), प्रारंभिक परीक्षा',
  },
  // The advertisement names the three parts of the paper but gives no question count for each part, so there is no mock test.
  patternConfirmed: false,
  mock: false,
  minutes: 135,
  marksPerQuestion: 4,
  totalQuestions: 150,
  totalMarks: 600,
  negative: { value: 1, label: { en: '−1 mark', hi: '−1 अंक' } },
  sections: [
    { subject: 'awareness', name: { en: 'General Studies', hi: 'सामान्य अध्ययन' }, questions: null },
    { subject: 'science', bank: ['science', 'maths'], name: { en: 'General Science and Mathematics', hi: 'सामान्य विज्ञान एवं गणित' }, questions: null },
    { subject: 'reasoning', name: { en: 'Mental Ability (comprehension, logic and reasoning)', hi: 'मानसिक क्षमता (बोध, तर्क और रीज़निंग)' }, questions: null },
  ],
  setsFrom: ['bihar-police-constable', 'ssc-gd', 'rrb-ntpc'],
  source: { name: 'BSSC, revised advertisement 02/23(A), 2nd Inter Level Combined Competitive Examination, para 7', url: advt },
  official: { name: { en: 'Bihar Staff Selection Commission, bssc.bihar.gov.in', hi: 'बिहार कर्मचारी चयन आयोग, bssc.bihar.gov.in' }, url: 'https://bssc.bihar.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Preliminary exam', hi: 'प्रारंभिक परीक्षा' },
      value: {
        en: 'One objective General Knowledge paper in three parts: (a) General Studies, (b) General Science and Mathematics, (c) Mental Ability. 150 questions, 4 marks for a right answer and 1 mark cut for a wrong answer, 2 hours 15 minutes, in Hindi and English.',
        hi: 'सामान्य ज्ञान का एक वस्तुनिष्ठ प्रश्न पत्र, तीन भागों में: (क) सामान्य अध्ययन, (ख) सामान्य विज्ञान एवं गणित, (ग) मानसिक क्षमता। 150 प्रश्न, सही उत्तर पर 4 अंक और गलत उत्तर पर 1 अंक कटता है, 2 घंटे 15 मिनट, हिंदी और अंग्रेज़ी में।',
      },
      ref: { en: 'Advt. 02/23(A), para 7, page 14', hi: 'विज्ञापन 02/23(A), कंडिका 7, पेज 14' },
      url: advt,
    },
    {
      label: { en: 'Books in the exam hall', hi: 'परीक्षा भवन में किताबें' },
      value: {
        en: 'The preliminary exam is open-book: you may bring one textbook for each part (NCERT, BSEB, ICSE or another board).',
        hi: 'प्रारंभिक परीक्षा में किताब ले जा सकते हैं: हर भाग के लिए एक पाठ्यपुस्तक (NCERT, BSEB, ICSE या किसी दूसरे बोर्ड की)।',
      },
      ref: { en: 'Advt. 02/23(A), para 7, page 14', hi: 'विज्ञापन 02/23(A), कंडिका 7, पेज 14' },
      url: advt,
    },
    {
      label: { en: 'Stages', hi: 'चरण' },
      value: {
        en: 'The preliminary exam shortlists 5 times the number of vacancies for the main exam. The main exam has its own separate notice. Ties go to the older candidate, then by name in alphabet order.',
        hi: 'प्रारंभिक परीक्षा से रिक्तियों के 5 गुना उम्मीदवार मुख्य परीक्षा के लिए चुने जाते हैं। मुख्य परीक्षा की अलग सूचना आती है। बराबर अंक होने पर अधिक आयु वाले को, फिर नाम के वर्णक्रम से वरीयता।',
      },
      ref: { en: 'Advt. 02/23(A), para 7, page 14', hi: 'विज्ञापन 02/23(A), कंडिका 7, पेज 14' },
      url: advt,
    },
    {
      label: { en: 'Vacancies', hi: 'रिक्तियाँ' },
      value: {
        en: '23,175 vacancies in total, after 10,976 new vacancies from 65 departments were added. Most posts are at pay Level 2; see the post table in the advertisement.',
        hi: 'कुल 23,175 रिक्तियाँ, 65 विभागों की 10,976 नई रिक्तियाँ जोड़ने के बाद। ज़्यादातर पद वेतन स्तर 2 के हैं; पदों की तालिका विज्ञापन में देखें।',
      },
      ref: { en: 'Advt. 02/23(A), page 1 and post table', hi: 'विज्ञापन 02/23(A), पेज 1 और पदों की तालिका' },
      url: advt,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: { en: 'Intermediate (Class 12). Some posts also need typing or computer skills; see the post table.', hi: 'इंटरमीडिएट (कक्षा 12)। कुछ पदों के लिए टंकण या कंप्यूटर कौशल भी चाहिए; पदों की तालिका देखें।' },
      ref: { en: 'Advt. 02/23(A), post table', hi: 'विज्ञापन 02/23(A), पदों की तालिका' },
      url: advt,
    },
    {
      label: { en: 'Age', hi: 'आयु' },
      value: {
        en: 'Counted on 01-08-2025. Minimum 18. Maximum: unreserved men 37; unreserved women 40; BC and EBC men and women 40; SC and ST 42; persons with disability 10 years more. Those who were within the age limit on 01-08-2015 stay eligible.',
        hi: '01-08-2025 को गिनी जाती है। न्यूनतम 18 वर्ष। अधिकतम: अनारक्षित पुरुष 37; अनारक्षित महिला 40; पिछड़ा और अत्यंत पिछड़ा वर्ग के पुरुष और महिला 40; अनुसूचित जाति और जनजाति 42; दिव्यांग 10 वर्ष अधिक। जो 01-08-2015 को आयु सीमा में थे, वे पात्र बने रहते हैं।',
      },
      ref: { en: 'Advt. 02/23(A), para 5, page 12', hi: 'विज्ञापन 02/23(A), कंडिका 5, पेज 12' },
      url: advt,
    },
    {
      label: { en: 'Dates and fee', hi: 'तारीख़ें और शुल्क' },
      value: {
        en: 'Online registration was open from 15-10-2025 to 25-11-2025; later notices changed some dates. Fee: Rs 100 for every candidate.',
        hi: 'ऑनलाइन पंजीकरण 15-10-2025 से 25-11-2025 तक खुला था; बाद की सूचनाओं में कुछ तारीख़ें बदलीं। शुल्क: हर उम्मीदवार के लिए ₹100।',
      },
      ref: { en: 'Advt. 02/23(A), page 1 and para 6, page 14', hi: 'विज्ञापन 02/23(A), पेज 1 और कंडिका 6, पेज 14' },
      url: advt,
    },
  ],
  notConfirmed: {
    en: [
      'How many questions each part of the paper has: the advertisement does not split the 150 questions.',
      'The main exam pattern and the exam dates: they come in separate notices.',
      'The advertisement is a scanned file read page by page. Check it, and the latest BSSC notices, before you apply or take books to the hall.',
    ],
    hi: [
      'प्रश्न पत्र के हर भाग में कितने प्रश्न हैं: विज्ञापन 150 प्रश्नों का बँटवारा नहीं देता।',
      'मुख्य परीक्षा का पैटर्न और परीक्षा की तारीख़ें: ये अलग सूचनाओं में आती हैं।',
      'विज्ञापन स्कैन की गई फ़ाइल है जिसे पेज-दर-पेज पढ़ा गया। आवेदन करने या परीक्षा भवन में किताब ले जाने से पहले इसे और BSSC की नई सूचनाएँ ज़रूर देखें।',
    ],
  },
  intro: {
    en: [
      'BSSC Inter Level is the Bihar Staff Selection Commission exam for Class 12 level posts in Bihar government departments. Advertisement 02/23(A) has 23,175 vacancies in total.',
      'The preliminary exam is one paper of 150 questions in 2 hours 15 minutes, with 4 marks for a right answer and 1 mark cut for a wrong one. It covers General Studies, General Science and Mathematics, and Mental Ability.',
    ],
    hi: [
      'BSSC इंटर स्तरीय परीक्षा बिहार कर्मचारी चयन आयोग की परीक्षा है, जिससे बिहार सरकार के विभागों में इंटर (कक्षा 12) स्तर के पद भरे जाते हैं। विज्ञापन 02/23(A) में कुल 23,175 रिक्तियाँ हैं।',
      'प्रारंभिक परीक्षा 2 घंटे 15 मिनट का 150 प्रश्नों का एक प्रश्न पत्र है, सही उत्तर पर 4 अंक और गलत पर 1 अंक कटता है। इसमें सामान्य अध्ययन, सामान्य विज्ञान एवं गणित और मानसिक क्षमता आते हैं।',
    ],
  },
  prepTips: {
    en: [
      'A wrong answer costs 1 mark against 4 for a right one, so skip questions where you cannot rule out any option.',
      'Even with a textbook allowed, there is little time to look things up: learn the basics well and know your book.',
      'Learn Bihar facts (history, rivers, districts, fairs) with the Bihar GK sets, along with national GK.',
    ],
    hi: [
      'गलत उत्तर पर 1 अंक कटता है और सही पर 4 मिलते हैं, इसलिए जिस प्रश्न में एक भी विकल्प न हटा सकें उसे छोड़ दें।',
      'किताब ले जाने की छूट होने पर भी देखने का समय कम होता है: बुनियादी बातें अच्छी तरह याद करें और अपनी किताब पहचानें।',
      'राष्ट्रीय GK के साथ बिहार GK सेट से बिहार के तथ्य (इतिहास, नदियाँ, ज़िले, मेले) याद करें।',
    ],
  },
};
