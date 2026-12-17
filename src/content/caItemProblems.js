// Lists what is wrong with one current affairs item (shape, both languages, PIB source, 1-2 questions). Used by tests.
const both = (o) => Boolean(o?.en?.trim?.()) && Boolean(o?.hi?.trim?.());

// A PIB press release page, the only source these items may use.
export const PIB_RELEASE = /^https:\/\/(www\.)?pib\.gov\.in\/PressReleasePage\.aspx\?PRID=\d+$/;

const validDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(`${s}T00:00:00Z`)) && new Date(`${s}T00:00:00Z`).toISOString().startsWith(s);

export function caItemProblems(item) {
  const out = [];
  if (!/^ca-\d{4}-\d{2}-\d{2}-[a-z0-9-]+$/.test(item.id || '')) out.push('id must look like ca-yyyy-mm-dd-words');
  if (!validDate(item.date)) out.push('date must be a real yyyy-mm-dd date');
  else if (!item.id?.startsWith(`ca-${item.date}-`)) out.push('id must start with its date');
  for (const f of ['title', 'summary']) if (!both(item[f])) out.push(`${f} needs English and Hindi`);
  const sentences = (item.summary?.en || '').split(/[.!?](\s|$)/).filter((s) => s && s.trim()).length;
  if (sentences < 1 || sentences > 4) out.push('summary should be 2-3 short sentences');
  if (item.source?.name !== 'PIB') out.push('source name must be PIB');
  if (!PIB_RELEASE.test(item.source?.url || '')) out.push('source url must be a pib.gov.in press release');
  if (item.source?.urlHi !== undefined && !PIB_RELEASE.test(item.source.urlHi)) out.push('Hindi source url must be a pib.gov.in press release');
  const qs = item.questions || [];
  if (qs.length < 1 || qs.length > 2) out.push('each item needs 1 or 2 questions');
  qs.forEach((q, i) => {
    for (const f of ['question', 'explanation']) if (!both(q[f])) out.push(`question ${i + 1} ${f} needs English and Hindi`);
    for (const l of ['en', 'hi']) {
      const opts = q.options?.[l] || [];
      if (opts.length !== 4 || opts.some((o) => !String(o).trim())) out.push(`question ${i + 1} needs 4 ${l} options`);
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= opts.length) out.push(`question ${i + 1} answer is not one of its ${l} options`);
    }
  });
  return out;
}
