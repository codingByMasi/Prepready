// Checks the exam screen question states and the summary counts.
import { describe, expect, it } from 'vitest';
import { countStates, stateOf } from './examState.js';

const st = { answers: { a: 1, b: 0 }, marked: { b: true, c: true }, visited: { a: true, b: true, c: true, d: true } };

describe('exam screen states', () => {
  it('gives each question one of the five states', () => {
    expect(stateOf('a', st)).toBe('answered');
    expect(stateOf('b', st)).toBe('answeredMarked');
    expect(stateOf('c', st)).toBe('marked');
    expect(stateOf('d', st)).toBe('notAnswered');
    expect(stateOf('e', st)).toBe('notVisited');
  });
  it('counts states for the summary', () => {
    expect(countStates(['a', 'b', 'c', 'd', 'e', 'f'].map((id) => ({ id })), st)).toEqual({ answered: 1, answeredMarked: 1, marked: 1, notAnswered: 1, notVisited: 2 });
  });
});
