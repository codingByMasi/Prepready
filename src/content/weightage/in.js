// Topic weightage pages for India: each exam's topics as named in its official syllabus, section by section, with the site pages that practise them.
// Questions per topic are added only after counting them in official RRB question papers; until then `perShift` is null and the page says "not yet checked".
// Links: { kind: 'notesTopic' | 'scienceTopic', topic } or { kind: 'set', set }. A topic with no matching page has links: [] and shows "coming soon".
const cen092025 = 'https://www.rrbcdg.gov.in/uploads/2025/09-LVL1/092025-CEN.pdf';

const notes = (topic) => ({ kind: 'notesTopic', topic });
const sci = (topic) => ({ kind: 'scienceTopic', topic });
const set = (slug) => ({ kind: 'set', set: slug });
const topic = (en, hi, links = []) => ({ name: { en, hi }, links, perShift: null });

export default {
  lastChecked: '2026-12-17',
  exams: [
    {
      exam: 'rrb-group-d',
      source: {
        name: { en: 'RRB CEN No. 09/2025 (Level 1), para 14.1', hi: 'RRB CEN No. 09/2025 (लेवल 1), पैरा 14.1' },
        url: cen092025,
      },
      // Para 14.1 says the section split in its table is only indicative, and that the topic list is illustrative, not complete.
      indicative: true,
      sections: [
        {
          subject: 'maths',
          topics: [
            topic('Number system', 'संख्या पद्धति', [set('number-system-set-1')]),
            topic('BODMAS', 'BODMAS', [notes('simplification-bodmas'), set('simplification-set-1')]),
            topic('Decimals', 'दशमलव'),
            topic('Fractions', 'भिन्न'),
            topic('LCM and HCF', 'LCM और HCF', [set('number-system-set-1')]),
            topic('Ratio and proportion', 'अनुपात और समानुपात', [notes('ratio-and-proportion'), set('ratio-and-proportion-set-1')]),
            topic('Percentages', 'प्रतिशत', [notes('percentage'), set('percentage-set-1')]),
            topic('Mensuration', 'क्षेत्रमिति', [set('mensuration-set-1')]),
            topic('Time and work', 'समय और कार्य', [notes('time-and-work'), set('time-and-work-set-1')]),
            topic('Time and distance', 'समय और दूरी', [notes('speed-and-distance'), set('speed-time-distance-set-1')]),
            topic('Simple and compound interest', 'साधारण और चक्रवृद्धि ब्याज', [notes('simple-and-compound-interest'), set('simple-interest-set-1')]),
            topic('Profit and loss', 'लाभ और हानि', [set('profit-and-loss-set-1')]),
            topic('Algebra', 'बीजगणित'),
            topic('Geometry and trigonometry', 'ज्यामिति और त्रिकोणमिति'),
            topic('Elementary statistics', 'प्रारंभिक सांख्यिकी', [set('average-set-1')]),
            topic('Square root', 'वर्गमूल'),
            topic('Age calculations', 'आयु संबंधी गणना', [set('problems-on-ages-set-1')]),
            topic('Calendar and clock', 'कैलेंडर और घड़ी', [set('clock-and-calendar-set-1')]),
            topic('Pipes and cistern', 'पाइप और टंकी'),
          ],
        },
        {
          subject: 'reasoning',
          topics: [
            topic('Analogies', 'सादृश्यता (एनालॉजी)', [set('analogy-set-1')]),
            topic('Alphabetical and number series', 'वर्णमाला और संख्या श्रृंखला', [notes('number-series'), set('alphabet-series-set-1'), set('number-series-set-1')]),
            topic('Coding and decoding', 'कोडिंग और डिकोडिंग', [set('coding-decoding-set-1')]),
            topic('Mathematical operations', 'गणितीय संक्रियाएँ', [set('mathematical-operations-set-1')]),
            topic('Relationships', 'संबंध'),
            topic('Syllogism', 'न्याय निगमन (सिलोजिज़्म)'),
            topic('Jumbling', 'जंबलिंग'),
            topic('Venn diagram', 'वेन आरेख'),
            topic('Data interpretation and sufficiency', 'आँकड़ों की व्याख्या और पर्याप्तता'),
            topic('Conclusions and decision making', 'निष्कर्ष और निर्णय लेना'),
            topic('Similarities and differences', 'समानताएँ और अंतर'),
            topic('Analytical reasoning', 'विश्लेषणात्मक तर्क'),
            topic('Classification', 'वर्गीकरण', [set('classification-set-1')]),
            topic('Directions', 'दिशाएँ', [notes('direction-sense'), set('direction-sense-set-1')]),
            topic('Statement, arguments and assumptions', 'कथन, तर्क और पूर्वधारणाएँ'),
          ],
        },
        {
          subject: 'science',
          // The notice names three subjects of Class 10 (CBSE) level, not single chapters.
          topics: [
            topic('Physics (Class 10 level)', 'भौतिकी (कक्षा 10 स्तर)', [sci('motion-and-force'), sci('light'), sci('electricity'), set('physics-basics-set-1')]),
            topic('Chemistry (Class 10 level)', 'रसायन विज्ञान (कक्षा 10 स्तर)', [sci('acids-bases-and-salts'), set('chemistry-basics-set-1')]),
            topic('Life sciences (Class 10 level)', 'जीव विज्ञान (कक्षा 10 स्तर)', [sci('human-body-systems'), sci('environment'), set('biology-basics-set-1')]),
          ],
        },
        {
          subject: 'awareness',
          // The notice asks for general awareness on current affairs in these areas. Each linked notes page names the same area in its own syllabusItem.
          topics: [
            topic('Science and technology', 'विज्ञान और प्रौद्योगिकी', [notes('science-and-technology-in-india')]),
            topic('Sports', 'खेल', [notes('sports-and-awards')]),
            topic('Culture', 'संस्कृति', [notes('indian-history-milestones'), notes('national-symbols-and-days')]),
            topic('Personalities', 'प्रसिद्ध व्यक्तित्व', [notes('indian-history-milestones'), notes('sports-and-awards')]),
            topic('Economics', 'अर्थशास्त्र', [notes('economy-basics')]),
            topic('Politics', 'राजनीति', [notes('indian-constitution')]),
            topic('Any other subject of importance', 'महत्व के अन्य विषय', [notes('indian-railways'), notes('indian-geography'), notes('national-symbols-and-days')]),
          ],
        },
      ],
    },
  ],
};
