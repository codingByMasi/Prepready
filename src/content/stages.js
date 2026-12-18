// Loads the later exam stages (such as RRB NTPC CBT 2): each one is an exam pack of its own exam's next stage, with its own sets and mock.
const files = import.meta.glob('./stages/*.js', { eager: true, import: 'default' });

export const stages = Object.values(files).flat();
export const stagesIn = (country) => stages.filter((s) => s.country === country);
// The stages of one exam, in file order.
export const stagesOf = (country, exam) => stagesIn(country).filter((s) => s.exam === exam);
// One stage by its exam and stage slug ('rrb-ntpc', 'cbt-2'), or undefined.
export const stageBy = (country, exam, stage) => stagesOf(country, exam).find((s) => s.stage === stage);
