import React from 'react';

const FEATURES = [
  {
    title: 'Session timeline',
    body: 'Replay events & metrics from real sessions to spot friction fast.',
    side: 'left'
  },
  {
    title: 'Config flags',
    body: 'Toggle balance variables & progression rates without code pushes.',
    side: 'right'
  }
];

export const FeaturePanels: React.FC = () => (
  <section className="py-24 px-6 border-y border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/30">
    <div className="max-w-6xl mx-auto flex flex-col gap-20">
      {FEATURES.map((f, idx) => (
        <div key={f.title} className={`grid md:grid-cols-2 gap-12 items-center ${f.side === 'right' ? 'md:[&>div:first-child]:order-2' : ''}`}>
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-4">{f.title}</h3>
            <p className="text-slate-300 leading-relaxed max-w-prose">{f.body}</p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 h-64 flex items-center justify-center text-slate-400 dark:text-slate-500 text-sm">Screenshot / mock #{idx + 1}</div>
        </div>
      ))}
    </div>
  </section>
);
