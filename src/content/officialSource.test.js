// Checks the official source test: government and exam body sites pass, coaching, news and look-alike sites fail.
import { describe, expect, it } from 'vitest';
import { officialSource } from './officialSource.js';

describe('officialSource', () => {
  it.each([
    'https://ssc.gov.in/api/x.pdf', 'https://www.rrbchennai.gov.in/downloads/a.pdf', 'https://ssc.nic.in/a.pdf',
    'https://uppbpb.gov.in/n.pdf', 'https://www.ibps.in/wp-content/a.pdf', 'https://opportunities.rbi.org.in/x',
    'https://cdnbbsr.s3waas.gov.in/a.pdf',
  ])('accepts %s', (u) => expect(officialSource(u)).toBe(true));
  it.each([
    'http://ssc.gov.in/a.pdf', 'https://testbook.com/x', 'https://www.adda247.com/x', 'https://ssc.gov.in.example.com/a',
    'https://gov.in.fake.org/a', 'https://satheessc.iitk.ac.in/x', 'not a link',
  ])('rejects %s', (u) => expect(officialSource(u)).toBe(false));
});
