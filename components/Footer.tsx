import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="container mx-auto grid gap-6 px-4 py-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="text-lg font-semibold text-white">RGPV SETU</h2>
          <p className="mt-2 text-sm text-slate-400">
            A focused, work-ready notes hub built for fast revisions, strong fundamentals, and professional outcomes.
          </p>
          <p className="mt-3 text-xs text-slate-500">
            All study materials remain the intellectual property of their respective authors and are shared only for
            reference and educational support.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-400">
            <span className="flex items-center gap-2">
              <i className="fa-solid fa-shield-heart"></i>
              Verified sources
            </span>
            <span className="flex items-center gap-2">
              <i className="fa-solid fa-headset"></i>
              Community support
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-3 text-sm text-slate-400">
          <span className="font-semibold uppercase tracking-[0.2em] text-slate-500">Quick links</span>
          <a className="transition hover:text-white" href="#sem1">Semester 1 notes</a>
          <a className="transition hover:text-white" href="#sem2">Semester 2 notes</a>
          <a className="transition hover:text-white" href="#sem3">Semester 3 notes</a>
          <a className="transition hover:text-white" href="#exam-tips">Exam workflow</a>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © 2024 RGPV SETU. Built for students who want to be work-ready.
      </div>
    </footer>
  );
};

export default Footer;
