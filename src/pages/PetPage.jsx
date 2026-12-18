// An exam's PET guide (RRB Group D): what the physical test asks, men's and women's standards from the notice, how it works, its dates, what comes after, our training advice and the FAQ.
import { showDate } from '../shared/lib/dates.js';
import { Breadcrumbs } from '../shared/ui/Breadcrumbs.jsx';
import { RelatedLinks } from '../shared/ui/RelatedLinks.jsx';
import { carryText, timeText } from '../features/pet/petText.js';
import { PetTraining } from '../features/pet/PetTraining.jsx';
import { ExamFaq } from './ExamFaq.jsx';

const genders = ['male', 'female'];
const stdKey = { male: 'stdMen', female: 'stdWomen' };

function StandardsTable({ std, t }) {
  return (
    <div className="table-wrap">
      <table className="pattern-table pet-table">
        <caption className="small">{t('petTableCaption')}</caption>
        <thead><tr><th scope="col">{t('petTest')}</th>{genders.map((g) => <th key={g} scope="col">{t(stdKey[g])}</th>)}</tr></thead>
        <tbody>
          <tr><th scope="row">{t('petRowCarry')}</th>{genders.map((g) => <td key={g}>{carryText(std[g].carry, t)}</td>)}</tr>
          <tr><th scope="row">{t('petRowRun', { metres: std.male.run.metres })}</th>{genders.map((g) => <td key={g}>{timeText(std[g].run.seconds, t)}</td>)}</tr>
        </tbody>
      </table>
    </div>
  );
}

export function PetPage({ route, data, t }) {
  const { lang } = route;
  const { exam, links, source } = data;
  // The notice reference with another paragraph number, such as 'CEN 09/2025, para 14.3'.
  const para = (p) => source.ref.replace(/[\d.]+$/, p);
  return (
    <>
      <Breadcrumbs items={data.crumbs} />
      <h1>{t('petHeading', { exam: exam.name, year: ` ${data.year}` })}</h1>
      <p className="lead">{t('petLead', { exam: exam.name })}</p>
      <p className="notice-box">{t('petChecked', { date: showDate(data.lastChecked, lang), ref: source.ref })}<a href={source.url} rel="noopener">{t('petOpenNotice')}</a></p>

      <h2>{t('petStdTitle', { exam: exam.name })}</h2>
      <StandardsTable std={data.std} t={t} />
      <ul className="facts">
        <li>{t('petChances', { ref: source.ref })}</li>
        <li>{t('petQualifying', { ref: source.ref })}</li>
      </ul>
      <p className="button-row"><a className="button button-primary" href={links.checker}>{t('petCheckerCta')}</a></p>

      <h2>{t('petHowTitle')}</h2>
      <ul className="elig-facts">
        {data.facts.map((f) => <li key={f.id}>{f.text} <span className="muted small">({para(f.para)})</span></li>)}
      </ul>

      <h2 id="dates">{t('petDatesTitle', { exam: exam.name })}</h2>
      <p>
        {!data.dates.confirmed && <strong>{t('petDatesNone')} </strong>}
        {data.dates.value}{' '}
        <a className="small" href={data.dates.source} rel="noopener">{t(data.dates.confirmed ? 'datesSource' : 'datesCheckHere')}</a>
      </p>
      <p className="small">{t('petDatesChecked', { date: showDate(data.dates.checked, lang) })}<a href={links.dates}>{t('petDatesLink', { exam: exam.name })}</a></p>

      <h2>{t('petAfterTitle')}</h2>
      <p>{data.after.text} <span className="muted small">({para(data.after.para)})</span></p>

      <h2>{t('petWordingTitle')}</h2>
      <p className="small">{t('petWordingNote', { ref: source.ref })}</p>
      {genders.map((g) => (
        <blockquote key={g} lang="en" className="pet-quote">
          <p><strong>{t(stdKey[g])}:</strong></p>
          <ul>{data.wording[g].map((w) => <li key={w}>{w}</li>)}</ul>
        </blockquote>
      ))}
      <blockquote lang="en" className="pet-quote"><p>{data.wording.qualifying}</p></blockquote>

      <PetTraining t={t} lang={lang} checker={links.checker} />

      <h2>{t('petMoreTitle', { exam: exam.name })}</h2>
      <ul>
        <li><a href={links.exam}>{t('relGuide', { exam: exam.name })}</a></li>
        <li><a href={links.standards}>{t('petLinkStd')}</a></li>
        {links.studyPlan && <li><a href={links.studyPlan}>{t('petLinkPlan', { exam: exam.name })}</a></li>}
      </ul>

      <ExamFaq faq={data.faq} exam={t('petFaqName', { exam: exam.name })} t={t} />
      <RelatedLinks rows={data.related} t={t} />
    </>
  );
}
