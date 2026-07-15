import { Play } from 'lucide-react';
import { categoryLabels, type PortfolioItem } from '@/data/portfolio';
import { cn } from '@/lib/utils';

interface PortfolioCardProps {
  item: PortfolioItem;
  onPlay: (item: PortfolioItem) => void;
}

export default function PortfolioCard({ item, onPlay }: PortfolioCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-black/5 bg-zinc-100 transition duration-500 hover:-translate-y-1 hover:border-gold/30 hover:shadow-2xl dark:border-white/10 dark:bg-zinc-900/60">
      <button
        className={cn('relative block w-full overflow-hidden text-left', item.thumbnailFit === 'contain' ? 'aspect-[4/3] bg-black' : 'aspect-video')}
        onClick={() => onPlay(item)}
        aria-label={`播放 ${item.title}`}
      >
        <img
          src={item.thumbnail}
          alt={item.title}
          className={cn('h-full w-full transition duration-700', item.thumbnailFit === 'contain' ? 'object-contain' : 'object-cover group-hover:scale-105')}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
        <span className={cn('absolute top-5 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[11px] tracking-wider text-white backdrop-blur-md', item.thumbnailFit === 'contain' ? 'right-5' : 'left-5')}>{categoryLabels[item.category]}</span>
        <span className="absolute bottom-5 right-5 grid h-12 w-12 place-items-center rounded-full bg-gold text-black shadow-glow transition duration-300 group-hover:scale-110"><Play size={20} fill="currentColor" /></span>
      </button>
      <div className="p-6">
        <div className="mb-3 flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold text-zinc-950 dark:text-white">{item.title}</h3>
          <span className="pt-1 text-xs text-zinc-500">{item.year}</span>
        </div>
        <p className="line-clamp-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{item.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {item.tags.map((tag) => <span key={tag} className="rounded-full bg-black/5 px-3 py-1 text-[11px] text-zinc-600 dark:bg-white/5 dark:text-zinc-400">{tag}</span>)}
        </div>
      </div>
    </article>
  );
}
