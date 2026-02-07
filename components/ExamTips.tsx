import React from 'react';

const tips = [
  {
    title: 'Plan like a pro',
    description: 'Block 90-minute deep-work sessions, then add quick review slots every 48 hours.',
    icon: 'fa-solid fa-calendar-check',
  },
  {
    title: 'Use the 2-4-7 review',
    description: 'Revisit notes after 2 days, 4 days, and 7 days to lock in recall for finals.',
    icon: 'fa-solid fa-rotate-right',
  },
  {
    title: 'Create a one-pager',
    description: 'Summarize each unit into a one-page cheat sheet for rapid last-minute revisions.',
    icon: 'fa-regular fa-file-lines',
  },
  {
    title: 'Practice with intent',
    description: 'Solve 3 past papers per subject, then annotate the common traps and key formulas.',
    icon: 'fa-solid fa-pen-nib',
  },
];

const ExamTips: React.FC = () => {
  return (
    <section id="exam-tips" className="mb-12">
      <div className="grid gap-8 rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950/40 px-6 py-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-300">Work-ready prep</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Study smarter, finish stronger.</h2>
          <p className="mt-4 text-slate-300">
            A quick workflow that keeps you consistent, reduces revision fatigue, and keeps you ready for interviews,
            practicals, and finals.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full border border-indigo-400/50 px-4 py-2 text-xs font-semibold text-indigo-200">Focus sprints</span>
            <span className="rounded-full border border-indigo-400/50 px-4 py-2 text-xs font-semibold text-indigo-200">Formula vault</span>
            <span className="rounded-full border border-indigo-400/50 px-4 py-2 text-xs font-semibold text-indigo-200">Weekly goals</span>
          </div>
        </div>
        <div className="grid gap-4">
          {tips.map((tip) => (
            <div key={tip.title} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-300">
                  <i className={tip.icon}></i>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">{tip.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{tip.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExamTips;
