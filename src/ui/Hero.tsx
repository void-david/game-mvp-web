import React from 'react';

interface HeroProps {
  submitted: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export const Hero: React.FC<HeroProps> = ({ submitted, onSubmit }) => (
  <section className="relative overflow-hidden">
    <div className="pt-24 pb-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
          Ship playable <span className="gradient-text">game MVPs</span> faster.
        </h1>
  <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 max-w-xl">Instrument, deploy, learn and iterate on core gameplay loops before investing months in content.</p>
        {!submitted ? (
          <form onSubmit={onSubmit} id="waitlist" className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg">
            <input required name="email" type="email" placeholder="Email address" className="flex-1 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/60 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-900 dark:text-slate-100" />
            <button type="submit" className="rounded-md bg-brand-500 hover:bg-brand-400 text-white font-semibold text-sm px-6 py-3 transition">Join waitlist</button>
          </form>
        ) : (
          <div className="mt-8 p-4 rounded-md bg-green-500/10 border border-green-400/40 text-green-300 text-sm font-medium">Thanks! You're on the list. WeBCl reach out soon.</div>
        )}
        <p className="mt-4 text-xs text-slate-500">No spam. Early adopters receive lifetime pricing discount.</p>
      </div>
      <div className="relative">
        <div className="aspect-video rounded-xl border border-slate-800 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 flex items-center justify-center text-slate-500 text-sm">Gameplay preview placeholder</div>
      </div>
    </div>
  </section>
);
