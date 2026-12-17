// Loads the exam dates and notices file for each country (build time only).
const files = import.meta.glob('./dates/*.json', { eager: true, import: 'default' });

export const stageOrder = ['notice', 'apply', 'exam', 'admit', 'answerKey', 'result', 'physical'];
export const statuses = ['confirmed', 'notAnnounced', 'unconfirmed'];

// Only notices on these official hosts may be used as a source.
export const officialHost = (url) => {
  const host = new URL(url).hostname;
  return host === 'ssc.gov.in' || /^(www\.)?rrb[a-z]*\.(gov|nic)\.in$/.test(host) || host === 'rrb.indianrailways.gov.in';
};

export const datesFor = (country) => files[`./dates/${country}.json`] || null;
