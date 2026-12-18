// Loads every exam pack and practice set (build time only; the browser bundle never imports this).
import { countries, countryById } from './countries.js';
import { poolOf } from './examGroups.js';

const examModules = import.meta.glob('./exams/*/*.js', { eager: true, import: 'default' });
const setModules = import.meta.glob('./sets/*/*.json', { eager: true, import: 'default' });

const subjectOrder = ['maths', 'reasoning', 'science', 'awareness', 'english', 'hindi', 'pedagogy'];
const levelOrder = ['easy', 'medium', 'hard'];

export const exams = Object.values(examModules);

export const sets = Object.entries(setModules)
  .map(([path, set]) => ({ ...set, country: path.split('/')[2] }))
  .sort((a, b) => subjectOrder.indexOf(a.subject) - subjectOrder.indexOf(b.subject)
    || a.topic.localeCompare(b.topic)
    || levelOrder.indexOf(a.level) - levelOrder.indexOf(b.level)
    || a.slug.localeCompare(b.slug));

export const examsIn = (country) => exams.filter((e) => e.country === country);
export const examById = (country, id) => exams.find((e) => e.country === country && e.id === id);
export const setsIn = (country) => sets.filter((s) => s.country === country);
export const setBySlug = (country, slug) => sets.find((s) => s.country === country && s.slug === slug);
// A set made for one stage of an exam ("stage": "cbt-2") belongs only to that stage's pack, so first-stage lists and mocks never take it.
export const sameStage = (s, exam) => (s.stage || null) === (exam.stage || null);
export const setsForExam = (exam) => sets.filter((s) => s.country === exam.country && sameStage(s, exam) && poolOf(exam).some((id) => s.exams.includes(id)));

export { countries, countryById };
