// Tests for the Inscript and Remington GAIL key layouts: typing real words key by key.
import { describe, expect, it } from 'vitest';
import { applyKey, keyId } from './keyLayout.js';

const type = (layout, keys) => keys.reduce((text, id) => applyKey(layout, text, id) ?? text, '');

describe('Remington GAIL', () => {
  it('types plain words', () => {
    expect(type('remington', ['KeyD', 'KeyE', 'KeyY'])).toBe('कमल');
    expect(type('remington', ['KeyD', 'KeyF', 'KeyR', 'KeyK', 'KeyC'])).toBe('किताब');
  });
  it('turns a half letter and ा into the full letter', () => {
    expect(type('remington', ['Slash', 'KeyK', 'KeyU'])).toBe('धन');
    expect(type('remington', ['S+BracketLeft', 'KeyK', 'KeyE', 'KeyK'])).toBe('क्षमा');
    expect(type('remington', ['S+KeyL', 'KeyD', 'KeyW', 'KeyY'])).toBe('स्कूल');
  });
  it('joins vowels and marks', () => {
    expect(type('remington', ['KeyV', 'KeyK', 'KeyE'])).toBe('आम');
    expect(type('remington', ['KeyV', 'KeyK', 'KeyS'])).toBe('ओ');
    expect(type('remington', ['KeyB', 'S+KeyZ'])).toBe('ई');
    expect(type('remington', ['KeyD', 'Backquote'])).toBe('क\u093C');
    expect(type('remington', ['S+Digit1', 'S+Digit1'])).toBe('॥');
  });
  it('types the rakar after and the reph before a letter', () => {
    expect(type('remington', ['KeyX', 'KeyZ'])).toBe('ग्र');
    expect(type('remington', ['S+KeyZ', 'KeyD'])).toBe('र्क');
  });
  it('leaves keys it does not know to the device', () => {
    expect(applyKey('remington', '', 'Digit5')).toBeNull();
    expect(applyKey('own', 'क', 'KeyD')).toBeNull();
  });
});

describe('Inscript', () => {
  it('types words with the halant key', () => {
    expect(type('inscript', ['KeyV', 'KeyC', 'KeyM', 'KeyD', 'KeyL', 'KeyS'])).toBe('नमस्ते');
    expect(type('inscript', ['S+Digit7', 'KeyC', 'KeyE'])).toBe('क्षमा');
    expect(type('inscript', ['S+KeyE', 'KeyC'])).toBe('आम');
  });
});

describe('keyId', () => {
  const ev = (o) => ({ getModifierState: () => false, ...o });
  it('names keys with Shift and AltGr', () => {
    expect(keyId(ev({ code: 'KeyD' }))).toBe('KeyD');
    expect(keyId(ev({ code: 'KeyD', shiftKey: true }))).toBe('S+KeyD');
    expect(keyId(ev({ code: 'Digit1', ctrlKey: true, altKey: true }))).toBe('G+Digit1');
  });
  it('skips shortcuts and phone keyboards', () => {
    expect(keyId(ev({ code: 'KeyC', ctrlKey: true }))).toBeNull();
    expect(keyId(ev({ code: '' }))).toBeNull();
    expect(keyId(ev({ code: 'KeyA', isComposing: true }))).toBeNull();
  });
});
