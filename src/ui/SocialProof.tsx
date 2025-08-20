import React from 'react';

export const SocialProof: React.FC = () => (
  <section className="py-24 px-6">
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold">Built with early studios</h2>
      <p className="mt-4 text-slate-600 dark:text-slate-300 max-w-2xl">WeBCre collaborating with a handful of indie & mid-size studios to shape the roadmap.</p>
      <div className="mt-10 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {['IndieForge','PixelPeak','ProtoLabs','LoopOps','PlayGrid','CoreWorks'].map(n => (
          <div key={n} className="h-20 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 flex items-center justify-center text-slate-500 dark:text-slate-500 text-sm">{n}</div>
        ))}
      </div>
    </div>
  </section>
);
