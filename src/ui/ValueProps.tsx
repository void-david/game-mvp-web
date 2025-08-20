import React from 'react';

const ITEMS = [
  {
    title: 'Focus on core loop',
    desc: 'Trim everything that does not prove retention-driving mechanics.'
  },
  {
    title: 'Realtime analytics',
    desc: 'See where players churn inside prototype sessions.'
  },
  {
    title: 'Fast iteration',
    desc: 'Pipeline to push builds & config toggles in minutes.'
  },
  {
    title: 'Collaborative notes',
    desc: 'Team shares observations & hypotheses in one place.'
  }
];

export const ValueProps: React.FC = () => (
  <section className="py-24 px-6" id="features">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold">Why this matters</h2>
  <p className="mt-4 text-slate-600 dark:text-slate-300 max-w-2xl">Studios lose months polishing content before validating player retention. We reverse that: validate first, scale later.</p>
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {ITEMS.map(i => (
          <div key={i.title} className="p-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-slate-300 dark:hover:border-slate-700 transition">
            <h3 className="font-semibold mb-2">{i.title}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{i.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
