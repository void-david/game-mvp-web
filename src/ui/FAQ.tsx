import React from 'react';

const FAQS = [
  {
    q: 'What is a game MVP?',
    a: 'A trimmed build focusing solely on validating the core retention loop before investing in content & polish.'
  },
  {
    q: 'How do I get access?',
    a: 'Join the waitlist— we will onboard a small cohort for feedback-driven development.'
  },
  {
    q: 'Will pricing change after launch?',
    a: 'Early adopters get a locked lifetime discount tier.'
  },
  {
    q: 'Do you integrate with engines?',
    a: 'Yes, Unity first (client + server events). Unreal exporter planned.'
  }
];

export const FAQ: React.FC = () => (
  <section id="faq" className="py-24 px-6">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold">FAQ</h2>
      <div className="mt-10 divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
        {FAQS.map(f => (
          <details key={f.q} className="group">
            <summary className="cursor-pointer list-none select-none bg-slate-100 dark:bg-slate-900/60 px-6 py-5 flex items-start justify-between gap-6 group-open:bg-slate-200 dark:group-open:bg-slate-900/80">
              <span className="font-medium text-sm md:text-base text-slate-800 dark:text-slate-200">{f.q}</span>
              <span className="text-slate-500 group-open:rotate-180 transition text-xs">▼</span>
            </summary>
            <div className="px-6 pb-6 pt-1 text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{f.a}</div>
          </details>
        ))}
      </div>
    </div>
  </section>
);
