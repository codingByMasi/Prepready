// Exam guide part: short questions and answers built from the exam's own facts. The same text is in the page's FAQPage data.
export function ExamFaq({ faq, exam, t }) {
  if (!faq?.length) return null;
  return (
    <section id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">{t('faqTitle', { exam })}</h2>
      {faq.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}
    </section>
  );
}
