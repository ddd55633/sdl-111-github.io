import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '@/data/portfolio';

const contacts = [
  { icon: Mail, label: '邮箱', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Phone, label: '电话', value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
  { icon: MapPin, label: '地址', value: siteConfig.location },
];

export default function Contact() {
  return (
    <main className="relative min-h-screen overflow-hidden px-5 pb-24 pt-36 sm:px-8">
      <div className="absolute right-0 top-20 h-[480px] w-[480px] rounded-full bg-gold/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl">
        <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-gold">LET'S CREATE</p>
        <h1 className="max-w-4xl text-5xl font-black leading-tight tracking-tight text-zinc-950 dark:text-white sm:text-7xl">有想法？<br />让我们把它<span className="text-gold">剪成作品。</span></h1>
        <p className="mt-8 max-w-2xl text-base leading-8 text-zinc-600 dark:text-zinc-400">欢迎商业广告、剧情短片、纪录片、AI漫剧及新媒体内容合作。请在邮件中附上项目类型、预计时长与时间计划。</p>

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {contacts.map(({ icon: Icon, label, value, href }) => {
            const content = <><Icon className="text-gold" size={25} /><p className="mt-8 text-xs tracking-widest text-zinc-500">{label}</p><p className="mt-2 break-all text-lg font-semibold text-zinc-950 dark:text-white">{value}</p>{href && <ArrowUpRight className="absolute right-5 top-5 text-zinc-400 transition group-hover:text-gold" size={19} />}</>;
            return href ? <a key={label} href={href} className="group relative rounded-2xl border border-black/5 bg-zinc-50 p-6 transition hover:-translate-y-1 hover:border-gold/40 dark:border-white/10 dark:bg-zinc-900/60">{content}</a> : <div key={label} className="relative rounded-2xl border border-black/5 bg-zinc-50 p-6 dark:border-white/10 dark:bg-zinc-900/60">{content}</div>;
          })}
        </div>
      </div>
    </main>
  );
}
