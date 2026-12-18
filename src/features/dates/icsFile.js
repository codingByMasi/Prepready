// Builds an iCalendar (.ics) file for one all-day exam date in the browser, following RFC 5545 (CRLF lines, folding, escaping).
const enc = new TextEncoder();

// Text values escape backslash, semicolon, comma and new lines.
export const escapeText = (s) => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

// Lines longer than 75 bytes are folded: CRLF and one space, never splitting a character in two.
export function fold(line) {
  const out = [];
  let cur = '';
  let bytes = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    const limit = out.length ? 74 : 75; // later lines start with a space, which counts too
    if (bytes + n > limit) { out.push(cur); cur = ''; bytes = 0; }
    cur += ch;
    bytes += n;
  }
  out.push(cur);
  return out.join('\r\n ');
}

const day = (iso) => iso.replace(/-/g, '');
// The day after an ISO date: all-day events end on the day after their last day.
export function nextDay(iso) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

// event: { uid, start, end (last day, optional), title, description, url, stamp (ISO date the data was checked), app (site name) }.
export function icsFile(ev) {
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', `PRODID:-//${escapeText(ev.app)}//Exam dates//EN`, 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT', `UID:${ev.uid}`, `DTSTAMP:${day(ev.stamp)}T000000Z`,
    `DTSTART;VALUE=DATE:${day(ev.start)}`, `DTEND;VALUE=DATE:${day(nextDay(ev.end || ev.start))}`,
    `SUMMARY:${escapeText(ev.title)}`,
    ...(ev.description ? [`DESCRIPTION:${escapeText(ev.description)}`] : []),
    ...(ev.url ? [`URL:${ev.url}`] : []),
    'TRANSP:TRANSPARENT', 'END:VEVENT', 'END:VCALENDAR',
  ];
  return `${lines.map(fold).join('\r\n')}\r\n`;
}

// A safe file name from the event's id.
export const icsName = (uid) => `${uid.split('@')[0].replace(/[^a-z0-9-]/gi, '-')}.ics`;
