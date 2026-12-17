// Exam pack: UP Police Sub-Inspector (Civil Police), Platoon Commander and equal posts, written exam by UPPRPB, from the 2026 notice.
const notice = 'https://uppbpb.gov.in/FilesUploaded/Notice/1-%20Application%20Form%20Vigyapti%20Dated-04.12.20261e36f29e-6d40-44e1-afef-f0d3ddc6d69f.pdf';

export default {
  id: 'up-police-si',
  country: 'in',
  group: 'state',
  state: 'uttar-pradesh',
  name: { en: 'UP Police SI', hi: 'UP पुलिस उप निरीक्षक (SI)' },
  fullName: {
    en: 'Uttar Pradesh Police Sub-Inspector (Civil Police), Platoon Commander and equal posts, written exam by UPPRPB',
    hi: 'उत्तर प्रदेश पुलिस उप निरीक्षक (नागरिक पुलिस), प्लाटून कमाण्डर और समकक्ष पद, UPPRPB की लिखित परीक्षा',
  },
  // The notice gives the four sections, questions, marks and time, but says nothing about negative marking, so there is no mock test.
  // The Basic law and Constitution part also has no practice bank yet.
  patternConfirmed: false,
  mock: false,
  minutes: 120,
  marksPerQuestion: 2.5,
  totalMarks: 400,
  negative: { value: null, label: { en: 'negative marking not stated in the notice', hi: 'विज्ञप्ति में नेगेटिव मार्किंग का उल्लेख नहीं' } },
  sections: [
    { subject: 'hindi', name: { en: 'General Hindi', hi: 'सामान्य हिंदी' }, questions: 40 },
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'Basic Law, Constitution and General Knowledge', hi: 'मूलभूत विधिक ज्ञान, संविधान और सामान्य ज्ञान' }, questions: 40 },
    { subject: 'maths', name: { en: 'Numerical and Mental Ability', hi: 'संख्यात्मक एवं मानसिक योग्यता' }, questions: 40 },
    { subject: 'reasoning', name: { en: 'Mental Aptitude, IQ and Reasoning', hi: 'मानसिक अभिरुचि, बुद्धिलब्धि और तार्किक क्षमता' }, questions: 40 },
  ],
  setsFrom: ['up-police-constable', 'ssc-gd', 'rrb-ntpc'],
  source: { name: 'UPPRPB, SI and equal posts direct recruitment 2026 notice no. PRPB-B (SI cadre)-25/2026 of 04-12-2026, para 3.1 and Annexure-1', url: notice },
  official: { name: { en: 'UP Police Recruitment and Promotion Board, uppbpb.gov.in', hi: 'उत्तर प्रदेश पुलिस भर्ती एवं प्रोन्नति बोर्ड, uppbpb.gov.in' }, url: 'https://uppbpb.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Written exam (2026 notice)', hi: 'लिखित परीक्षा (2026 की विज्ञप्ति)' },
      value: {
        en: 'One objective OMR paper (pen and paper), 2 hours, 160 questions with 4 options, 400 marks. Four sections of 40 questions and 100 marks each, so each question is worth 2.5 marks. If the exam runs in several shifts, marks are normalized.',
        hi: 'एक वस्तुनिष्ठ OMR प्रश्न पत्र (पेन और कागज़), 2 घंटे, 4 विकल्पों वाले 160 प्रश्न, 400 अंक। चार खंड, हर खंड में 40 प्रश्न और 100 अंक, यानी हर प्रश्न 2.5 अंक का। परीक्षा कई पालियों में हो तो अंकों का सामान्यीकरण होता है।',
      },
      ref: { en: '2026 notice, para 3.1 (pages 7-8) and Annexure-1 table (page 28)', hi: '2026 की विज्ञप्ति, पैरा 3.1 (पेज 7-8) और परिशिष्ट-1 की तालिका (पेज 28)' },
      url: notice,
    },
    {
      label: { en: 'Pass marks', hi: 'उत्तीर्ण होने के अंक' },
      value: { en: 'At least 35% in each section and at least 50% of the total marks.', hi: 'हर खंड में कम से कम 35% और कुल अंकों में कम से कम 50%।' },
      ref: { en: '2026 notice, para 3.1(i), page 7', hi: '2026 की विज्ञप्ति, पैरा 3.1(i), पेज 7' },
      url: notice,
    },
    {
      label: { en: 'Language of the paper', hi: 'प्रश्न पत्र की भाषा' },
      value: { en: 'All sections are in Hindi and English except General Hindi. If there is a doubt, the English version is taken as correct.', hi: 'सामान्य हिंदी को छोड़कर सभी खंड हिंदी और अंग्रेज़ी में होते हैं। किसी संदेह की स्थिति में अंग्रेज़ी रूप सही माना जाता है।' },
      ref: { en: '2026 notice, page 9', hi: '2026 की विज्ञप्ति, पेज 9' },
      url: notice,
    },
    {
      label: { en: 'Section 2 topics', hi: 'खंड 2 के विषय' },
      value: {
        en: 'The syllabus for Basic Law, Constitution and General Knowledge includes the Bharatiya Nyaya Sanhita (BNS) and Bharatiya Nagarik Suraksha Sanhita (BNSS), the Constitution, general science, history, economy, Uttar Pradesh knowledge and computers.',
        hi: 'मूलभूत विधिक ज्ञान, संविधान और सामान्य ज्ञान के पाठ्यक्रम में भारतीय न्याय संहिता (BNS) और भारतीय नागरिक सुरक्षा संहिता (BNSS), संविधान, सामान्य विज्ञान, इतिहास, अर्थव्यवस्था, उत्तर प्रदेश से जुड़ा ज्ञान और कंप्यूटर शामिल हैं।',
      },
      ref: { en: '2026 notice, Annexure-1, page 28', hi: '2026 की विज्ञप्ति, परिशिष्ट-1, पेज 28' },
      url: notice,
    },
    {
      label: { en: 'Posts (2026 notice)', hi: 'पद (2026 की विज्ञप्ति)' },
      value: {
        en: '1,668 posts: Sub-Inspector Civil Police (men and women) 115; Platoon Commander PAC / Sub-Inspector Armed Police (men) 1,513; Platoon Commander / Sub-Inspector Special Security Force (men) 40. The Armed Police and Special Security Force posts are for men only.',
        hi: 'कुल 1,668 पद: उप निरीक्षक नागरिक पुलिस (पुरुष और महिला) 115; प्लाटून कमाण्डर PAC / उप निरीक्षक सशस्त्र पुलिस (पुरुष) 1,513; प्लाटून कमाण्डर / उप निरीक्षक विशेष सुरक्षा बल (पुरुष) 40। सशस्त्र पुलिस और विशेष सुरक्षा बल के पद केवल पुरुषों के लिए हैं।',
      },
      ref: { en: '2026 notice, pages 1-2', hi: '2026 की विज्ञप्ति, पेज 1-2' },
      url: notice,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: { en: 'A graduate degree from a university set up by law in India, or equal. You must already have it when you apply.', hi: 'भारत में विधि द्वारा स्थापित विश्वविद्यालय से स्नातक उपाधि, या समकक्ष। आवेदन के समय उपाधि होनी चाहिए।' },
      ref: { en: '2026 notice, para 2.7, page 4', hi: '2026 की विज्ञप्ति, पैरा 2.7, पेज 4' },
      url: notice,
    },
    {
      label: { en: 'Age (2026 notice)', hi: 'आयु (2026 की विज्ञप्ति)' },
      value: {
        en: '21 to 28 years on 01-07-2026 (born not before 02-07-1998 and not after 01-07-2005). SC, ST and OBC candidates and UP state government employees get 5 years more. Ex-servicemen have their own rule in the notice.',
        hi: '01-07-2026 को 21 से 28 वर्ष (जन्म 02-07-1998 से पहले नहीं और 01-07-2005 के बाद नहीं)। अनुसूचित जाति, जनजाति, अन्य पिछड़ा वर्ग और उत्तर प्रदेश सरकार के कर्मचारियों को 5 वर्ष की छूट। भूतपूर्व सैनिकों के लिए विज्ञप्ति में अलग नियम है।',
      },
      ref: { en: '2026 notice, paras 2.9 and 2.10, pages 4-5', hi: '2026 की विज्ञप्ति, पैरा 2.9 और 2.10, पेज 4-5' },
      url: notice,
    },
    {
      label: { en: 'Height and chest', hi: 'लंबाई और सीना' },
      value: {
        en: 'Men: 168 cm (ST 160 cm); chest 79 cm, 84 cm expanded (ST 77/82 cm), with at least 5 cm expansion. Women: 152 cm (ST 147 cm) and at least 40 kg.',
        hi: 'पुरुष: 168 सेमी (अनुसूचित जनजाति 160 सेमी); सीना 79 सेमी, फुलाकर 84 सेमी (अनुसूचित जनजाति 77/82 सेमी), कम से कम 5 सेमी फुलाव। महिला: 152 सेमी (अनुसूचित जनजाति 147 सेमी) और कम से कम 40 किलो।',
      },
      ref: { en: '2026 notice, para 3.2, pages 10-11', hi: '2026 की विज्ञप्ति, पैरा 3.2, पेज 10-11' },
      url: notice,
    },
    {
      label: { en: 'Race (qualifying only)', hi: 'दौड़ (केवल अर्हक)' },
      value: { en: 'Men 4.8 km in 28 minutes; women 2.4 km in 16 minutes.', hi: 'पुरुष 4.8 किमी 28 मिनट में; महिला 2.4 किमी 16 मिनट में।' },
      ref: { en: '2026 notice, para 3.3, page 12', hi: '2026 की विज्ञप्ति, पैरा 3.3, पेज 12' },
      url: notice,
    },
    {
      label: { en: 'Final merit', hi: 'अंतिम मेधा' },
      value: {
        en: 'Made from the written exam marks of those who pass the race. There is no waiting list. Ties go first to a preferential qualification (NIELIT/DOEACC "O" level, 2 years in the Territorial Army, or NCC "B" certificate), then to the older candidate, then by name in English alphabet order.',
        hi: 'दौड़ पास करने वालों के लिखित परीक्षा के अंकों से बनती है। कोई प्रतीक्षा सूची नहीं होती। बराबर अंक होने पर पहले अधिमानी अर्हता (NIELIT/DOEACC "O" लेवल, प्रादेशिक सेना में 2 वर्ष, या NCC "B" प्रमाणपत्र), फिर अधिक आयु, फिर अंग्रेज़ी वर्णमाला के क्रम में नाम देखा जाता है।',
      },
      ref: { en: '2026 notice, paras 2.8 and 3.4, pages 4 and 13-14', hi: '2026 की विज्ञप्ति, पैरा 2.8 और 3.4, पेज 4 और 13-14' },
      url: notice,
    },
    {
      label: { en: 'Dates and fee (2026 notice)', hi: 'तारीख़ें और शुल्क (2026 की विज्ञप्ति)' },
      value: {
        en: 'Apply and pay online from 05-12-2026 to 04-01-2027 (fee reconciliation up to 07-01-2027). One Time Registration (OTR) is required. Fee: Rs 500 for General, EWS and OBC; Rs 400 for SC and ST.',
        hi: 'ऑनलाइन आवेदन और शुल्क 05-12-2026 से 04-01-2027 तक (शुल्क समाधान 07-01-2027 तक)। वन टाइम रजिस्ट्रेशन (OTR) ज़रूरी है। शुल्क: सामान्य, EWS और OBC ₹500; अनुसूचित जाति और जनजाति ₹400।',
      },
      ref: { en: '2026 notice, paras 2 and 2.5, pages 2-3', hi: '2026 की विज्ञप्ति, पैरा 2 और 2.5, पेज 2-3' },
      url: notice,
    },
  ],
  pay: [
    {
      label: { en: 'All posts in this notice', hi: 'इस विज्ञप्ति के सभी पद' },
      value: { en: 'Pay Level 6 (Rs 35,400 to Rs 1,12,400)', hi: 'वेतन स्तर 6 (₹35,400 से ₹1,12,400)' },
      ref: { en: '2026 notice, para 1.1, page 1', hi: '2026 की विज्ञप्ति, पैरा 1.1, पेज 1' },
      url: notice,
    },
  ],
  notConfirmed: {
    en: [
      'Whether a wrong answer loses marks: the exam rules in the notice (para 3.1 and its notes) say nothing about it. That is "not stated", not "no negative marking".',
      'The exam date: the notice does not give it.',
      'The notice is a scanned file and we read it page by page. Check the notice itself before you apply.',
    ],
    hi: [
      'गलत उत्तर पर अंक कटते हैं या नहीं: विज्ञप्ति के परीक्षा नियमों (पैरा 3.1 और उसके नोट) में इसका उल्लेख नहीं है। इसका मतलब "बताया नहीं गया" है, "नेगेटिव मार्किंग नहीं है" नहीं।',
      'परीक्षा की तारीख़: विज्ञप्ति में नहीं दी गई।',
      'विज्ञप्ति स्कैन की गई फ़ाइल है और हमने उसे पेज-दर-पेज पढ़ा है। आवेदन से पहले मूल विज्ञप्ति ज़रूर देखें।',
    ],
  },
  intro: {
    en: [
      'UP Police SI is the Uttar Pradesh exam for Sub-Inspectors in the civil police and for Platoon Commanders in the PAC and the Special Security Force. The UP Police Recruitment and Promotion Board (UPPRPB) runs it. The 2026 notice is for 1,668 posts at pay level 6.',
      'The written exam has four sections of 40 questions each: General Hindi; Basic Law, Constitution and General Knowledge; Numerical and Mental Ability; and Mental Aptitude, IQ and Reasoning. You need 35% in every section and 50% overall, then a height and chest test and a race.',
    ],
    hi: [
      'UP पुलिस SI उत्तर प्रदेश में नागरिक पुलिस के उप निरीक्षक और PAC व विशेष सुरक्षा बल के प्लाटून कमाण्डर की भर्ती परीक्षा है। इसे उत्तर प्रदेश पुलिस भर्ती एवं प्रोन्नति बोर्ड (UPPRPB) कराता है। 2026 की विज्ञप्ति वेतन स्तर 6 के 1,668 पदों के लिए है।',
      'लिखित परीक्षा में 40-40 प्रश्नों के चार खंड हैं: सामान्य हिंदी; मूलभूत विधिक ज्ञान, संविधान और सामान्य ज्ञान; संख्यात्मक एवं मानसिक योग्यता; और मानसिक अभिरुचि, बुद्धिलब्धि और तार्किक क्षमता। हर खंड में 35% और कुल 50% अंक चाहिए, फिर लंबाई-सीने की जाँच और दौड़ होती है।',
    ],
  },
  prepTips: {
    en: [
      'You must score 35% in every section, so do not leave any of the four sections weak.',
      'General Hindi is only in Hindi and is a full section: practise grammar sets every week.',
      'Read the basics of the Constitution and the new criminal laws (BNS and BNSS) along with Uttar Pradesh GK.',
      'Start running early: the race is 4.8 km in 28 minutes for men and 2.4 km in 16 minutes for women.',
    ],
    hi: [
      'हर खंड में 35% अंक ज़रूरी हैं, इसलिए चारों में से कोई खंड कमज़ोर न छोड़ें।',
      'सामान्य हिंदी केवल हिंदी में होती है और पूरा खंड है: हर हफ़्ते व्याकरण के सेट करें।',
      'उत्तर प्रदेश GK के साथ संविधान और नए आपराधिक कानूनों (BNS और BNSS) की बुनियादी बातें पढ़ें।',
      'दौड़ की तैयारी जल्दी शुरू करें: पुरुषों के लिए 4.8 किमी 28 मिनट में और महिलाओं के लिए 2.4 किमी 16 मिनट में।',
    ],
  },
};
