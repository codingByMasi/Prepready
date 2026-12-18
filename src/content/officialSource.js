// Says whether a link is an official exam source: a Government of India or state government site, or the exam body's own site.
// Coaching, news and mirror sites never pass. SATHEE (IIT Kanpur) is a named secondary source, not an official one.
const bodies = new Set([
  'ibps.in', 'www.ibps.in', 'rbi.org.in', 'www.rbi.org.in', 'opportunities.rbi.org.in', 'licindia.in', 'www.licindia.in',
  'rbidocs.rbi.org.in', 'sbi.co.in', 'sbi.bank.in', 'iafrecruitment.edcil.co.in', 'joinindiancoastguard.cdac.in', 'bseh.org.in', 'www.mahatet.in', 'mahatet.in',
]);

export function officialSource(url) {
  let host;
  try { host = new URL(url).hostname; } catch { return false; }
  if (!url.startsWith('https://')) return false;
  return /\.(gov|nic)\.in$/.test(host) || bodies.has(host);
}
