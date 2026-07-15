import { useMemo, useState } from 'react';
import { categoryLabels, portfolioItems, type PortfolioCategory, type PortfolioItem } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import PortfolioCard from './PortfolioCard';
import VideoModal from './VideoModal';

type Filter = 'all' | PortfolioCategory;

export default function PortfolioSection() {
  const [filter, setFilter] = useState<Filter>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const filteredItems = useMemo(() => filter === 'all' ? portfolioItems : portfolioItems.filter((item) => item.category === filter), [filter]);
  const filters: { value: Filter; label: string }[] = [
    { value: 'all', label: '全部作品' },
    ...Object.entries(categoryLabels).map(([value, label]) => ({ value: value as PortfolioCategory, label })),
  ];

  return (
    <section id="portfolio" className="scroll-mt-20 border-t border-black/5 py-24 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-gold">SELECTED WORKS</p>
            <h2 className="text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">精选作品</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-600 dark:text-zinc-400">覆盖商业广告、影视短片、AI漫剧与人物纪录，以精准节奏服务内容表达。</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button key={item.value} onClick={() => setFilter(item.value)} className={cn('rounded-full border px-4 py-2 text-xs transition', filter === item.value ? 'border-gold bg-gold text-black' : 'border-black/10 text-zinc-600 hover:border-gold hover:text-gold dark:border-white/10 dark:text-zinc-400')}>{item.label}</button>
            ))}
          </div>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {filteredItems.map((item) => <PortfolioCard key={item.id} item={item} onPlay={setSelectedItem} />)}
        </div>
      </div>
      <VideoModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
}
