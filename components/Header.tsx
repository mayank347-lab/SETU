import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-lg font-bold text-white shadow-lg">
            RS
          </div>
          <div>
            <p className="text-lg font-semibold text-white">RGPV SETU</p>
            <p className="text-sm text-slate-400">Work-ready study hub</p>
          </div>
        </div>
        <nav className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
          <a className="transition hover:text-white" href="#sem1">Semester 1</a>
          <a className="transition hover:text-white" href="#sem2">Semester 2</a>
          <a className="transition hover:text-white" href="#sem3">Semester 3</a>
          <a className="transition hover:text-white" href="#exam-tips">Exam tips</a>
        </nav>
        <a
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-200"
          href="#sem1"
        >
          Start learning
          <i className="fa-solid fa-arrow-right"></i>
        </a>
      </div>
    </header>
  );
};

export default Header;
