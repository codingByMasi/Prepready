// The typing test choices: practice or RRB exam mode, language, passage, time and Hindi key layout.
import { LAYOUTS } from './keyLayout.js';

const MINUTES = [1, 2, 5, 10];

export function TypingSetup({ opts, setOpts, list, again, onStart, t }) {
  const { mode, lang, pi, minutes, layout } = opts;
  const set = (patch) => setOpts((o) => ({ ...o, ...patch }));
  return (
    <form className="calc" onSubmit={(e) => { e.preventDefault(); onStart(); }}>
      <label className="field" htmlFor="ty-mode">{t('typingMode')}</label>
      <select id="ty-mode" className="input" value={mode} onChange={(e) => set({ mode: e.target.value })}>
        <option value="practice">{t('typingMode_practice')}</option>
        <option value="exam">{t('typingMode_exam')}</option>
      </select>
      {mode === 'exam' && <p className="small">{t('typingExamNote')}</p>}
      <label className="field" htmlFor="ty-lang">{t('typingLang')}</label>
      <select id="ty-lang" className="input" value={lang} onChange={(e) => set({ lang: e.target.value, pi: 0 })}>
        <option value="en">English</option>
        <option value="hi">हिंदी</option>
      </select>
      <label className="field" htmlFor="ty-passage">{t('typingPassage')}</label>
      <select id="ty-passage" className="input" value={pi} onChange={(e) => set({ pi: Number(e.target.value) })}>
        {list.map((p, i) => <option key={p.id} value={i}>{p.title}</option>)}
      </select>
      {mode === 'practice' && (
        <>
          <label className="field" htmlFor="ty-min">{t('typingTime')}</label>
          <select id="ty-min" className="input" value={minutes} onChange={(e) => set({ minutes: Number(e.target.value) })}>
            {MINUTES.map((m) => <option key={m} value={m}>{t('examMinutes', { min: m })}</option>)}
          </select>
        </>
      )}
      {lang === 'hi' && (
        <>
          <label className="field" htmlFor="ty-layout">{t('typingLayout')}</label>
          <select id="ty-layout" className="input" value={layout} onChange={(e) => set({ layout: e.target.value })}>
            {LAYOUTS.map((l) => <option key={l} value={l}>{t(`typingLayout_${l}`)}</option>)}
          </select>
          <p className="small">{t(layout === 'own' ? 'typingHindiNote' : 'typingLayoutNote')}</p>
        </>
      )}
      <div className="button-row">
        <button type="submit" className="button button-primary">{again ? t('typingAgain') : t('typingStart')}</button>
      </div>
    </form>
  );
}
