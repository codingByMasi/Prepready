// Exam pack: UP Police Constable (Civil Police and Special Security Force) written exam, from the UPPRPB 2026 notice.
const notice2023 = 'https://uppbpb.gov.in/FilesUploaded/DirectRecruitement/Constable-Vigyapti-2023cf266aaa-aa8a-471c-beab-35d72d47100f.pdf';
const notices = 'https://uppbpb.gov.in/Home/Notice';
const amendment2025 = 'https://uppbpb.gov.in/FilesUploaded/RecruitmentRules/CONST%20NIYAMAWALI%2031-12-2025ecbbc37d-b2d3-4c72-b73d-ef9347b82168.pdf';
const notice2026 = 'https://uppbpb.gov.in/FilesUploaded/Notice/Notice_Constable_2026eb1b9005-fc79-4111-bc25-4b935dc60727.pdf';

export default {
  id: 'up-police-constable',
  country: 'in',
  group: 'state',
  state: 'uttar-pradesh',
  name: { en: 'UP Police Constable', hi: 'UP पुलिस कांस्टेबल' },
  fullName: { en: 'Uttar Pradesh Police Constable (Civil Police), written exam by UPPRPB', hi: 'उत्तर प्रदेश पुलिस आरक्षी (नागरिक पुलिस), UPPRPB की लिखित परीक्षा' },
  // The notice gives 150 questions for the four subjects together, with no split per subject, and says nothing about
  // negative marking in its exam rules, so there is no mock test or marks calculator.
  patternConfirmed: false,
  minutes: 120,
  marksPerQuestion: 2,
  totalQuestions: 150,
  totalMarks: 300,
  negative: { value: null, label: { en: 'negative marking not stated in the notice', hi: 'विज्ञप्ति में नेगेटिव मार्किंग का उल्लेख नहीं' } },
  sections: [
    { subject: 'awareness', name: { en: 'General Knowledge', hi: 'सामान्य ज्ञान' }, questions: null },
    { subject: 'hindi', name: { en: 'General Hindi', hi: 'सामान्य हिंदी' }, questions: null },
    { subject: 'maths', name: { en: 'Numerical and Mental Ability', hi: 'संख्यात्मक एवं मानसिक योग्यता' }, questions: null },
    { subject: 'reasoning', name: { en: 'Mental Aptitude, IQ and Reasoning Ability', hi: 'मानसिक अभिरुचि, बुद्धिलब्धि और तार्किक क्षमता' }, questions: null },
  ],
  source: { name: 'UPPRPB, Constable and equal posts direct recruitment 2026 notice no. PRPB-B (Constable cadre)-18/2026, para 3.1 and Annexure-1', url: notice2026 },
  official: { name: { en: 'UP Police Recruitment and Promotion Board, uppbpb.gov.in', hi: 'उत्तर प्रदेश पुलिस भर्ती एवं प्रोन्नति बोर्ड, uppbpb.gov.in' }, url: 'https://uppbpb.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Written exam (2026 notice)', hi: 'लिखित परीक्षा (2026 की विज्ञप्ति)' },
      value: {
        en: 'One objective OMR paper, 2 hours, 150 questions of 2 marks each, 300 marks, on four subjects: General Knowledge, General Hindi, Numerical and Mental Ability, and Mental Aptitude, IQ and Reasoning. The notice gives 150 questions for the four subjects together and does not split them by subject. If the exam runs in several shifts, marks are normalized.',
        hi: 'एक वस्तुनिष्ठ OMR प्रश्न पत्र, 2 घंटे, 2-2 अंक के 150 प्रश्न, 300 अंक, चार विषयों पर: सामान्य ज्ञान, सामान्य हिंदी, संख्यात्मक एवं मानसिक योग्यता, और मानसिक अभिरुचि, बुद्धिलब्धि और तार्किक क्षमता। विज्ञप्ति चारों विषयों के लिए मिलाकर 150 प्रश्न बताती है और विषयवार बँटवारा नहीं देती। परीक्षा कई पालियों में हो तो अंकों का सामान्यीकरण होता है।',
      },
      ref: { en: '2026 notice, para 3.1 (pages 6-7) and Annexure-1 table (page 27)', hi: '2026 की विज्ञप्ति, पैरा 3.1 (पेज 6-7) और परिशिष्ट-1 की तालिका (पेज 27)' },
      url: notice2026,
    },
    {
      label: { en: 'Minimum marks in the written exam', hi: 'लिखित परीक्षा में न्यूनतम अंक' },
      value: { en: 'Unreserved 30%, EWS 25%, OBC 25%, SC and ST 20%.', hi: 'अनारक्षित 30%, EWS 25%, अन्य पिछड़ा वर्ग 25%, अनुसूचित जाति और जनजाति 20%।' },
      ref: { en: '2026 notice, para 3.1', hi: '2026 की विज्ञप्ति, पैरा 3.1' },
      url: notice2026,
    },
    {
      label: { en: 'Posts (2026 notice)', hi: 'पद (2026 की विज्ञप्ति)' },
      value: {
        en: '2,954 posts: Constable Civil Police (men and women) 2,060 and Constable Special Security Force (men only) 894.',
        hi: 'कुल 2,954 पद: आरक्षी नागरिक पुलिस (पुरुष और महिला) 2,060 और आरक्षी विशेष सुरक्षा बल (केवल पुरुष) 894।',
      },
      ref: { en: '2026 notice, page 1', hi: '2026 की विज्ञप्ति, पेज 1' },
      url: notice2026,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: { en: 'Class 12 (intermediate) from a board set up by law, or equal. You must already have it when you apply.', hi: 'विधि द्वारा स्थापित बोर्ड से कक्षा 12 (इंटरमीडिएट), या समकक्ष। आवेदन के समय यह योग्यता होनी चाहिए।' },
      ref: { en: '2026 notice, para 2.7, page 3', hi: '2026 की विज्ञप्ति, पैरा 2.7, पेज 3' },
      url: notice2026,
    },
    {
      label: { en: 'Age (2026 notice)', hi: 'आयु (2026 की विज्ञप्ति)' },
      value: {
        en: 'On 01-07-2026: men 18 to 22 years (born 02-07-2004 to 01-07-2008), women 18 to 25 years (born 02-07-2001 to 01-07-2008). SC, ST and OBC candidates and UP state government employees get 5 years more; ex-servicemen get 3 years over their service.',
        hi: '01-07-2026 को: पुरुष 18 से 22 वर्ष (जन्म 02-07-2004 से 01-07-2008), महिला 18 से 25 वर्ष (जन्म 02-07-2001 से 01-07-2008)। अनुसूचित जाति, जनजाति, अन्य पिछड़ा वर्ग और उत्तर प्रदेश सरकार के कर्मचारियों को 5 वर्ष की छूट; भूतपूर्व सैनिकों को सेवा अवधि के ऊपर 3 वर्ष।',
      },
      ref: { en: '2026 notice, para 2.9 and age relaxation table, pages 4-5', hi: '2026 की विज्ञप्ति, पैरा 2.9 और आयु छूट तालिका, पेज 4-5' },
      url: notice2026,
    },
    {
      label: { en: 'Height and chest', hi: 'लंबाई और सीना' },
      value: {
        en: 'Men: 168 cm (ST 160 cm); chest 79 cm, 84 cm expanded (ST 77/82 cm), with at least 5 cm expansion. Women: 152 cm (ST 147 cm) and at least 40 kg.',
        hi: 'पुरुष: 168 सेमी (अनुसूचित जनजाति 160 सेमी); सीना 79 सेमी, फुलाकर 84 सेमी (अनुसूचित जनजाति 77/82 सेमी), कम से कम 5 सेमी फुलाव। महिला: 152 सेमी (अनुसूचित जनजाति 147 सेमी) और कम से कम 40 किलो।',
      },
      ref: { en: '2026 notice, para 3.2, pages 9-10', hi: '2026 की विज्ञप्ति, पैरा 3.2, पेज 9-10' },
      url: notice2026,
    },
    {
      label: { en: 'Race (qualifying only)', hi: 'दौड़ (केवल अर्हक)' },
      value: { en: 'Men 4.8 km in 25 minutes; women 2.4 km in 14 minutes.', hi: 'पुरुष 4.8 किमी 25 मिनट में; महिला 2.4 किमी 14 मिनट में।' },
      ref: { en: '2026 notice, para 3.3, page 10', hi: '2026 की विज्ञप्ति, पैरा 3.3, पेज 10' },
      url: notice2026,
    },
    {
      label: { en: 'Dates and fee (2026 notice)', hi: 'तारीख़ें और शुल्क (2026 की विज्ञप्ति)' },
      value: {
        en: 'Apply and pay online from 11-12-2026 to 10-01-2027 (fee reconciliation up to 13-01-2027). One Time Registration (OTR) is required. Fee: Rs 500 for General, EWS and OBC; Rs 400 for SC and ST.',
        hi: 'ऑनलाइन आवेदन और शुल्क 11-12-2026 से 10-01-2027 तक (शुल्क समाधान 13-01-2027 तक)। वन टाइम रजिस्ट्रेशन (OTR) ज़रूरी है। शुल्क: सामान्य, EWS और OBC ₹500; अनुसूचित जाति और जनजाति ₹400।',
      },
      ref: { en: '2026 notice, paras 2 and 2.5, pages 2-3', hi: '2026 की विज्ञप्ति, पैरा 2 और 2.5, पेज 2-3' },
      url: notice2026,
    },
    {
      label: { en: 'Rules behind this recruitment', hi: 'इस भर्ती के नियम' },
      value: {
        en: 'The 2026 notice follows the UP Police Constable and Head Constable Service Rules, 2015 as amended in 2025, and the UP Special Security Force Rules, 2021. The board\'s rules list has the Fourth Amendment Rules, 2025, dated 31.12.2025.',
        hi: '2026 की विज्ञप्ति उत्तर प्रदेश पुलिस आरक्षी और मुख्य आरक्षी सेवा नियमावली, 2015 (2025 में संशोधित) और उत्तर प्रदेश विशेष सुरक्षा बल नियमावली, 2021 के अनुसार है। बोर्ड की नियमावली सूची में 31.12.2025 की चतुर्थ संशोधन नियमावली, 2025 है।',
      },
      ref: { en: '2026 notice, section 3, page 6; UPPRPB recruitment rules list, rules of 31.12.2025', hi: '2026 की विज्ञप्ति, खंड 3, पेज 6; UPPRPB भर्ती नियमावली सूची, 31.12.2025 की नियमावली' },
      url: amendment2025,
    },
    {
      label: { en: 'Earlier notice (2023)', hi: 'पिछली विज्ञप्ति (2023)' },
      value: { en: 'The 2023 notice was for 60,244 posts, with the same 150 questions, 300 marks and 2 hours.', hi: '2023 की विज्ञप्ति 60,244 पदों के लिए थी, उसमें भी 150 प्रश्न, 300 अंक और 2 घंटे थे।' },
      ref: { en: '2023 notice, section 4', hi: '2023 की विज्ञप्ति, खंड 4' },
      url: notice2023,
    },
    {
      label: { en: 'Selection stages (2025 recruitment)', hi: 'चयन के चरण (भर्ती 2025)' },
      value: { en: 'Written exam (held on 8, 9 and 10 June 2026), then document check and physical standard test, then the race, then the final selection list (14.10.2026).', hi: 'लिखित परीक्षा (8, 9 और 10 जून 2026 को हुई), फिर दस्तावेज़ जाँच और शारीरिक मानक परीक्षा, फिर दौड़, फिर अंतिम चयन सूची (14.10.2026)।' },
      ref: { en: 'UPPRPB notices page: notices of 31.07.2026, 10.08.2026, 23.09.2026 and 14.10.2026', hi: 'UPPRPB सूचना पेज: 31.07.2026, 10.08.2026, 23.09.2026 और 14.10.2026 की सूचनाएँ' },
      url: notices,
    },
  ],
  pay: [
    {
      label: { en: 'Constable Civil Police and Constable Special Security Force', hi: 'आरक्षी नागरिक पुलिस और आरक्षी विशेष सुरक्षा बल' },
      value: { en: 'Pay Level 3 (Rs 21,700 to Rs 69,100)', hi: 'वेतन स्तर 3 (₹21,700 से ₹69,100)' },
      ref: { en: '2026 notice, para 1.1, page 1', hi: '2026 की विज्ञप्ति, पैरा 1.1, पेज 1' },
      url: notice2026,
    },
  ],
  notConfirmed: {
    en: [
      'How many questions each subject has: the notice gives 150 questions for the four subjects together and does not split them by subject.',
      'Whether a wrong answer loses marks: the exam rules in the notice (para 3.1) say nothing about it. That is "not stated", not "no negative marking".',
      'The exact day of the notice: it is handwritten on the scanned file; the board\'s notices page lists it on 10.12.2026. The notice is a scanned file read page by page, so check it yourself before you apply.',
    ],
    hi: [
      'हर विषय में कितने प्रश्न हैं: विज्ञप्ति चारों विषयों के लिए मिलाकर 150 प्रश्न बताती है और विषयवार बँटवारा नहीं देती।',
      'गलत उत्तर पर अंक कटते हैं या नहीं: विज्ञप्ति के परीक्षा नियमों (पैरा 3.1) में इसका उल्लेख नहीं है। इसका मतलब "बताया नहीं गया" है, "नेगेटिव मार्किंग नहीं है" नहीं।',
      'विज्ञप्ति की सही तारीख़: स्कैन फ़ाइल पर दिन हाथ से लिखा है; बोर्ड के सूचना पेज पर यह 10.12.2026 को दिखती है। विज्ञप्ति स्कैन की गई फ़ाइल है जिसे पेज-दर-पेज पढ़ा गया, इसलिए आवेदन से पहले ख़ुद देख लें।',
    ],
  },
  intro: {
    en: [
      'UP Police Constable is the Uttar Pradesh exam for constables in the state civil police and the Special Security Force. The UP Police Recruitment and Promotion Board (UPPRPB) runs it. The 2026 notice is for 2,954 posts at pay level 3.',
      'The written exam has four subjects: General Knowledge, General Hindi, Numerical and Mental Ability, and Mental Aptitude, IQ and Reasoning. After the written exam come a document check, a height and chest test, and a race.',
    ],
    hi: [
      'UP पुलिस कांस्टेबल उत्तर प्रदेश की नागरिक पुलिस और विशेष सुरक्षा बल में आरक्षी (कांस्टेबल) की भर्ती परीक्षा है। इसे उत्तर प्रदेश पुलिस भर्ती एवं प्रोन्नति बोर्ड (UPPRPB) कराता है। 2026 की विज्ञप्ति वेतन स्तर 3 के 2,954 पदों के लिए है।',
      'लिखित परीक्षा में चार विषय हैं: सामान्य ज्ञान, सामान्य हिंदी, संख्यात्मक एवं मानसिक योग्यता, और मानसिक अभिरुचि, बुद्धिलब्धि और तार्किक क्षमता। लिखित परीक्षा के बाद दस्तावेज़ जाँच, लंबाई और सीने की जाँच और दौड़ होती है।',
    ],
  },
  prepTips: {
    en: [
      'General Hindi is a full subject here: practise पर्यायवाची, विलोम and लिंग-वचन sets every week.',
      'Learn Uttar Pradesh facts (districts, rivers, symbols, festivals) with the two UP GK sets, along with national GK.',
      'The maths topics in the 2023 notice include percentage, ratio, interest, profit and loss, average, time and work, time and distance and mensuration.',
      'Start running early: the race is 4.8 km in 25 minutes for men and 2.4 km in 14 minutes for women in the 2026 notice.',
    ],
    hi: [
      'यहाँ सामान्य हिंदी पूरा विषय है: हर हफ़्ते पर्यायवाची, विलोम और लिंग-वचन के सेट करें।',
      'राष्ट्रीय GK के साथ दो UP GK सेट से उत्तर प्रदेश के तथ्य (ज़िले, नदियाँ, प्रतीक, त्योहार) याद करें।',
      '2023 की विज्ञप्ति के गणित विषयों में प्रतिशत, अनुपात, ब्याज, लाभ-हानि, औसत, समय और कार्य, समय और दूरी और क्षेत्रमिति शामिल हैं।',
      'दौड़ की तैयारी जल्दी शुरू करें: 2026 की विज्ञप्ति में पुरुषों के लिए 4.8 किमी 25 मिनट में और महिलाओं के लिए 2.4 किमी 14 मिनट में।',
    ],
  },
};
