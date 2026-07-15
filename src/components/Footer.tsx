import { ArrowUp } from 'lucide-react';
import { siteConfig } from '@/data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-black/5 py-8 dark:border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-xs text-zinc-500 sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} {siteConfig.name} · {siteConfig.brand}. All rights reserved.</p>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center gap-2 transition hover:text-gold">返回顶部 <ArrowUp size={14} /></button>
      </div>
    </footer>
  );
}
