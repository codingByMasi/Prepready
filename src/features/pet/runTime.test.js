// Checks reading a typed run time, the pass or fail line at the exact official limits, and the seconds over or under.
import { describe, expect, it } from 'vitest';
import { checkRun, clock, readTime } from './runTime.js';

describe('readTime', () => {
  it('reads minutes and seconds', () => {
    expect(readTime('4', '15')).toEqual({ seconds: 255 });
    expect(readTime(' 5 ', '40')).toEqual({ seconds: 340 });
    expect(readTime('5', '')).toEqual({ seconds: 300 });
    expect(readTime('4', '05')).toEqual({ seconds: 245 });
  });
  it.each([
    ['', '', 'blank'], ['', '30', 'blank'], [null, undefined, 'blank'],
    ['abc', '10', 'notNumber'], ['4', 'x', 'notNumber'], ['4:15', '', 'notNumber'],
    ['-4', '10', 'negative'], ['4', '-5', 'negative'],
    ['4.5', '', 'notWhole'], ['4', '15.3', 'notWhole'],
    ['4', '60', 'secRange'], ['4', '75', 'secRange'],
    ['0', '0', 'zero'], ['0', '', 'zero'],
    ['1', '59', 'tooFast'], ['0', '45', 'tooFast'],
    ['60', '0', 'tooSlow'], ['99', '59', 'tooSlow'],
  ])('%s min %s s gives %s', (m, s, error) => {
    expect(readTime(m, s)).toEqual({ error });
  });
});

describe('checkRun at the official limits', () => {
  it('men: 4 min 15 s (255 s) passes, one second more fails', () => {
    expect(checkRun(255, readTime('4', '15').seconds)).toEqual({ pass: true, diff: 0 });
    expect(checkRun(255, readTime('4', '16').seconds)).toEqual({ pass: false, diff: 1 });
    expect(checkRun(255, readTime('4', '14').seconds)).toEqual({ pass: true, diff: 1 });
    expect(checkRun(255, readTime('3', '50').seconds)).toEqual({ pass: true, diff: 25 });
    expect(checkRun(255, readTime('5', '0').seconds)).toEqual({ pass: false, diff: 45 });
  });
  it('women: 5 min 40 s (340 s) passes, one second more fails', () => {
    expect(checkRun(340, readTime('5', '40').seconds)).toEqual({ pass: true, diff: 0 });
    expect(checkRun(340, readTime('5', '41').seconds)).toEqual({ pass: false, diff: 1 });
    expect(checkRun(340, readTime('5', '39').seconds)).toEqual({ pass: true, diff: 1 });
    expect(checkRun(340, readTime('6', '30').seconds)).toEqual({ pass: false, diff: 50 });
  });
  it('writes a clock time', () => {
    expect(clock(255)).toBe('4:15');
    expect(clock(305)).toBe('5:05');
  });
});
