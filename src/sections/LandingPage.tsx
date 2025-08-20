import React, { useState, useEffect } from 'react';
import { Logo } from '../ui/Logo';
import { Hero } from '../ui/Hero';
import { ValueProps } from '../ui/ValueProps';
import { FeaturePanels } from '../ui/FeaturePanels';
import { SocialProof } from '../ui/SocialProof';
import { FAQ } from '../ui/FAQ';
import { FooterCTA } from '../ui/FooterCTA';
import { SiteFooter } from '../ui/SiteFooter';

export const LandingPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [dark, setDark] = useState<boolean>(() => {
    // Persist preference in localStorage
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme');
      if (stored === 'dark') return true;
      if (stored === 'light') return false;
      // Fallback to prefers-color-scheme
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [dark]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const email = formData.get('email');
    if (typeof email === 'string' && email.includes('@')) {
      // Simulate network submission; in real MVP hook to serverless endpoint.
      setTimeout(() => setSubmitted(true), 400);
    }
  }

  return (
    <div>
      <header className="px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Early Preview</span>
        </div>
        <nav className="hidden md:flex gap-8 text-sm text-slate-600 dark:text-slate-300">
          <a href="#features" className="hover:text-slate-900 dark:hover:text-white">Features</a>
          <a href="#pricing" className="hover:text-slate-900 dark:hover:text-white">Pricing</a>
            <a href="#faq" className="hover:text-slate-900 dark:hover:text-white">FAQ</a>
          <a href="https://github.com" className="hover:text-slate-900 dark:hover:text-white" target="_blank" rel="noreferrer">GitHub</a>
        </nav>
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Toggle theme"
            onClick={() => setDark(d => !d)}
            className="inline-flex items-center justify-center rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition h-9 w-9 text-sm"
          >
            {dark ? '☀️' : '🌙'}
          </button>
          <a href="#waitlist" className="inline-flex items-center gap-1 rounded-md bg-brand-500 hover:bg-brand-400 transition text-white text-sm font-semibold px-4 py-2">Join waitlist</a>
        </div>
      </header>
      <main>
        <Hero submitted={submitted} onSubmit={handleSubmit} />
        <ValueProps />
        <FeaturePanels />
        <SocialProof />
        {/* Pricing teaser */}
        <section id="pricing" className="py-24 px-6 bg-slate-900/40 border-y border-slate-800">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Simple pricing</h2>
            <p className="text-slate-300 max-w-2xl">WeBCre finalizing plan details. Early adopters get generous usage and a lifetime discount. Join the waitlist to lock it in.</p>
            <div className="mt-10 grid md:grid-cols-3 gap-6">
              {[
                { name: 'Starter', desc: 'Indies validating first prototypes', price: 'TBD' },
                { name: 'Studio', desc: 'Teams needing collaboration & analytics', price: 'TBD' },
                { name: 'Pro', desc: 'Advanced telemetry + priority support', price: 'TBD' }
              ].map(t => (
                <div key={t.name} className="rounded-lg border border-slate-800 bg-slate-900/60 p-6 flex flex-col">
                  <h3 className="font-semibold text-lg">{t.name}</h3>
                  <p className="text-sm text-slate-400 mt-1 flex-1">{t.desc}</p>
                  <div className="text-2xl font-bold mt-4">{t.price}</div>
                  <a href="#waitlist" className="mt-6 inline-block text-center rounded-md bg-brand-500 hover:bg-brand-400 transition text-white text-sm font-semibold px-4 py-2">Join waitlist</a>
                </div>
              ))}
            </div>
          </div>
        </section>
        <FAQ />
        <FooterCTA />
      </main>
      <SiteFooter />
    </div>
  );
};
