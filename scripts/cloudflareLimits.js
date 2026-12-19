// Cloudflare Pages free-plan limits, and a check of the build folder against them (read on Cloudflare's limits page, 19 Dec 2026).

export const LIMITS = {
  files: 20000, // files per site
  fileBytes: 25 * 1024 * 1024, // 25 MiB per file
  headerRules: 100, // rules in _headers
  headerLineChars: 2000, // characters per header line
};

// Problems that would stop Cloudflare Pages from taking the build. files: [{ path, size }], headersText: the _headers file.
export function cloudflareProblems(files, headersText = '') {
  const problems = [];
  if (files.length > LIMITS.files) problems.push(`${files.length} files, over the ${LIMITS.files} file limit`);
  for (const f of files) {
    if (f.size > LIMITS.fileBytes) problems.push(`${f.path} is ${(f.size / 1048576).toFixed(1)} MiB, over the 25 MiB file limit`);
  }
  const lines = headersText.split('\n');
  const rules = lines.filter((l) => /^(\/|https?:\/\/)/.test(l)).length;
  if (rules > LIMITS.headerRules) problems.push(`_headers has ${rules} rules, over the ${LIMITS.headerRules} rule limit`);
  lines.forEach((l, i) => {
    if (l.length > LIMITS.headerLineChars) problems.push(`_headers line ${i + 1} is ${l.length} characters, over ${LIMITS.headerLineChars}`);
  });
  return problems;
}
