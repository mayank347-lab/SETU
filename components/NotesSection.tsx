import React from 'react';

type Subject = {
  name: string;
  link: string;
};

type NotesSectionProps = {
  id: string;
  title: string;
  subjects: Subject[];
};

const NotesSection: React.FC<NotesSectionProps> = ({ id, title, subjects }) => {
  return (
    <section id={id} className="mb-12 rounded-3xl border border-slate-800 bg-slate-900/60 px-6 py-8 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-white">{title}</h2>
          <p className="mt-2 text-sm text-slate-400">
            Curated handwritten notes, key topics, and formula sheets to help you revise faster and stay work-ready.
          </p>
        </div>
        <span className="rounded-full border border-slate-700 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Updated weekly
        </span>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {subjects.map((subject) => (
          <article
            key={subject.name}
            className="flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/70 p-5 transition hover:-translate-y-1 hover:border-indigo-500/60 hover:shadow-xl"
          >
            <div>
              <h3 className="text-lg font-semibold text-white">{subject.name}</h3>
              <p className="mt-2 text-sm text-slate-400">
                Includes syllabus breakdowns, unit highlights, and exam-focused questions.
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-slate-400">
                <i className="fa-regular fa-folder-open"></i>
                Drive folder
              </span>
              <a
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-3 py-1 text-xs font-semibold text-white transition hover:border-white hover:text-white"
                href={subject.link}
                target="_blank"
                rel="noreferrer"
              >
                Open notes
                <i className="fa-solid fa-arrow-up-right-from-square"></i>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default NotesSection;
