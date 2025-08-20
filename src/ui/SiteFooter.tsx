import React from 'react';

export const SiteFooter: React.FC = () => (
  <footer className="px-6 py-12 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 md:items-center justify-between">
      <p className="text-slate-500 dark:text-slate-500">© {new Date().getFullYear()} Game MVP Platform</p>
      <nav className="flex flex-wrap gap-x-6 gap-y-2 text-slate-500 dark:text-slate-400">
        {[
          ['#features', 'Features'],
          ['#pricing', 'Pricing'],
          ['#faq', 'FAQ'],
          ['/terms', 'Terms'],
          ['/privacy', 'Privacy']
        ].map(([href, label]) => (
          <a key={href} href={href} className="hover:text-slate-800 dark:hover:text-slate-200 transition">{label}</a>
        ))}
      </nav>
    </div>
  </footer>
);
