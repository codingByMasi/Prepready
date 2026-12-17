// Turns a mock with a choice section (English or Hindi) into the plain mock the runner and scorer use.
export const choiceKeys = (mock) => (mock.sections.find((s) => s.choices)?.choices || []).map((c) => c.key);

export function applyChoice(mock, key) {
  return {
    ...mock,
    sections: mock.sections.map((s) => {
      if (!s.choices) return s;
      const { choices, ...rest } = s;
      const c = choices.find((x) => x.key === key) || choices[0];
      return { ...rest, name: `${s.name}: ${c.name}`, questions: c.questions };
    }),
  };
}
