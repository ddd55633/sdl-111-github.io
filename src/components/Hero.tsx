import { ArrowDown, ArrowUpRight, Film } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '@/data/portfolio';

export default function Hero() {
  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-ink pt-20">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-[position:68%_center] bg-no-repeat sm:bg-center"
        style={{ backgroundImage: `url('${import.meta.env.BASE_URL}images/hero-character-background.jpg')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-black/20" />
      <div className="relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8">
        <div className="max-w-4xl animate-fade-up">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-black/30 px-4 py-2 text-xs font-medium tracking-[0.18em] text-gold backdrop-blur-md">
            <Film size={15} /> VIDEO EDITOR · 剪辑师
          </div>
          <p className="mb-3 text-sm tracking-[0.34em] text-zinc-300">{siteConfig.name}</p>
          <h1 className="text-5xl font-black leading-[1.05] tracking-tight text-white drop-shadow-2xl sm:text-7xl lg:text-8xl">
            让每一次剪辑，<br />
            <span className="text-gold">都成为叙事。</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-8 text-zinc-300 drop-shadow-lg sm:text-lg">{siteConfig.description} 从素材整理、结构搭建到声音与色彩，为每一帧寻找准确的位置。</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#portfolio" className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-amber-400 hover:shadow-glow">
              查看作品 <ArrowDown size={17} />
            </a>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/20 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-gold hover:text-gold">
              项目合作 <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
