import { Aperture, AudioLines, Clapperboard, Palette, Scissors, Sparkles } from 'lucide-react';
import { siteConfig } from '@/data/portfolio';

const skills = [
  { icon: Scissors, title: '剪辑与叙事', detail: '结构搭建、节奏控制、多线叙事、情绪铺陈' },
  { icon: Palette, title: '调色与风格', detail: '基础校色、风格化调色、画面统一与质感塑造' },
  { icon: AudioLines, title: '声音设计', detail: '对白整理、环境声、音效设计与音乐节奏匹配' },
  { icon: Sparkles, title: '视觉包装', detail: '字幕系统、动态图形、转场与社交媒体版本适配' },
];

export default function About() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 pb-24 pt-36 sm:px-8">
      <section className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
        <div>
          <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-gold">ABOUT ME</p>
          <h1 className="text-5xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-6xl">关于<br /><span className="text-gold">{siteConfig.name}</span></h1>
          <div className="mt-10 aspect-[4/5] overflow-hidden rounded-2xl border border-black/5 bg-zinc-100 dark:border-white/10 dark:bg-zinc-900">
            <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_center,rgba(245,158,11,.18),transparent_45%)]">
              <div className="text-center"><Aperture className="mx-auto text-gold" size={64} strokeWidth={1} /><p className="mt-5 text-sm tracking-[0.3em] text-zinc-500">EDITOR · STORYTELLER</p></div>
            </div>
          </div>
        </div>
        <div className="lg:pt-16">
          <p className="text-xl leading-9 text-zinc-700 dark:text-zinc-300">我是一名专注于影像叙事的剪辑师。我相信好的剪辑不只是镜头的连接，而是对时间、情绪和观众注意力的精确设计。</p>
          <p className="mt-6 leading-8 text-zinc-600 dark:text-zinc-400">工作中重视前期理解与后期协作，从素材管理、粗剪结构、精剪节奏到声音与色彩统一，持续寻找最适合项目的表达方式。</p>

          <div className="mt-14">
            <h2 className="flex items-center gap-3 text-xl font-semibold text-zinc-950 dark:text-white"><Clapperboard className="text-gold" size={22} /> 工作经历</h2>
            <div className="mt-7 space-y-8 border-l border-gold/30 pl-7">
              <div><p className="text-xs text-gold">至今</p><h3 className="mt-2 font-semibold text-zinc-950 dark:text-white">自由剪辑师 · 影视后期</h3><p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">参与商业短片、品牌内容、剧情短片与新媒体视频的剪辑和后期制作。</p></div>
              <div><p className="text-xs text-gold">持续成长</p><h3 className="mt-2 font-semibold text-zinc-950 dark:text-white">个人影像创作</h3><p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">围绕人物、城市与情绪主题进行剪辑实验，探索声音、节奏与叙事的关系。</p></div>
            </div>
          </div>

          <div className="mt-14">
            <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">专业技能</h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {skills.map(({ icon: Icon, title, detail }) => (
                <div key={title} className="rounded-2xl border border-black/5 bg-zinc-50 p-5 dark:border-white/10 dark:bg-zinc-900/50">
                  <Icon className="text-gold" size={22} /><h3 className="mt-4 font-semibold text-zinc-950 dark:text-white">{title}</h3><p className="mt-2 text-xs leading-6 text-zinc-600 dark:text-zinc-400">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
