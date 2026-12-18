// Checks the .ics format: required lines, CRLF endings, all-day dates with an exclusive end, escaping and 75-byte folding.
import { describe, expect, it } from 'vitest';
import { escapeText, fold, icsFile, icsName, nextDay } from './icsFile.js';

const ev = { uid: 'cds-2027-apply-0@examtestify.com', start: '2026-12-22', title: 'CDS (I) 2027: last day to apply', description: 'Check the notice, then apply', url: 'https://upsc.gov.in/', stamp: '2026-12-18', app: 'ExamTestify' };
const bytes = (s) => new TextEncoder().encode(s).length;

describe('ics file', () => {
  const text = icsFile(ev);
  const lines = text.split('\r\n');
  it('has the calendar and event wrapper with CRLF line ends', () => {
    expect(text.endsWith('\r\n')).toBe(true);
    expect(text.replace(/\r\n/g, '')).not.toMatch(/[\r\n]/);
    expect(lines[0]).toBe('BEGIN:VCALENDAR');
    for (const l of ['VERSION:2.0', 'PRODID:-//ExamTestify//Exam dates//EN', 'BEGIN:VEVENT', 'END:VEVENT', 'END:VCALENDAR', 'UID:cds-2027-apply-0@examtestify.com', 'DTSTAMP:20261218T000000Z']) expect(lines).toContain(l);
  });
  it('writes one all-day date with the end on the next day', () => {
    expect(lines).toContain('DTSTART;VALUE=DATE:20261222');
    expect(lines).toContain('DTEND;VALUE=DATE:20261223');
  });
  it('covers a date range up to and including its last day', () => {
    const r = icsFile({ ...ev, start: '2026-12-11', end: '2027-01-10' }).split('\r\n');
    expect(r).toContain('DTSTART;VALUE=DATE:20261211');
    expect(r).toContain('DTEND;VALUE=DATE:20270111');
  });
  it('rolls over months, years and leap days', () => {
    expect(nextDay('2026-12-31')).toBe('2027-01-01');
    expect(nextDay('2028-02-28')).toBe('2028-02-29');
    expect(nextDay('2027-02-28')).toBe('2027-03-01');
  });
  it('escapes commas, semicolons, backslashes and new lines', () => {
    expect(escapeText('a, b; c\\d\ne')).toBe('a\\, b\\; c\\\\d\\ne');
    expect(lines).toContain('DESCRIPTION:Check the notice\\, then apply');
  });
  it('folds long lines at 75 bytes without breaking Hindi letters', () => {
    const long = `SUMMARY:${'सीडीएस परीक्षा की आख़िरी तारीख़ '.repeat(4)}`;
    const folded = fold(long);
    const parts = folded.split('\r\n');
    expect(parts.length).toBeGreaterThan(1);
    for (const p of parts) expect(bytes(p)).toBeLessThanOrEqual(75);
    for (const p of parts.slice(1)) expect(p.startsWith(' ')).toBe(true);
    expect(parts.map((p, i) => (i ? p.slice(1) : p)).join('')).toBe(long);
    expect(fold('SHORT:1')).toBe('SHORT:1');
  });
  it('makes a plain file name', () => {
    expect(icsName(ev.uid)).toBe('cds-2027-apply-0.ics');
  });
});
