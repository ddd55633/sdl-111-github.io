import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/lib/utils';

const navItems = [
  { to: '/', label: '作品' },
  { to: '/about', label: '关于' },
  { to: '/contact', label: '联系' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-black/5 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-ink/80">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <NavLink to="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="h-11 w-11 overflow-hidden rounded-full border border-gold/70 bg-black shadow-[0_0_18px_rgba(245,158,11,0.16)] transition duration-300 group-hover:border-gold group-hover:shadow-glow">
            <img
              src={`${import.meta.env.BASE_URL}images/sdl-avatar.png`}
              alt="Sdl头像"
              className="h-full w-full object-cover"
              width="44"
              height="44"
            />
          </span>
          <span className="text-lg font-semibold tracking-[0.22em] text-zinc-950 dark:text-white">Sdl</span>
        </NavLink>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => cn('text-sm transition hover:text-gold', isActive ? 'text-gold' : 'text-zinc-600 dark:text-zinc-300')}
            >
              {item.label}
            </NavLink>
          ))}
          <button onClick={toggleTheme} aria-label="切换主题" className="rounded-full border border-black/10 p-2.5 text-zinc-700 transition hover:border-gold hover:text-gold dark:border-white/10 dark:text-zinc-300">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>

        <button className="rounded-full border border-black/10 p-2.5 text-zinc-900 dark:border-white/10 dark:text-white md:hidden" onClick={() => setOpen((value) => !value)} aria-label="打开导航">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-black/5 bg-white px-5 py-5 dark:border-white/10 dark:bg-ink md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => cn('rounded-xl px-4 py-3 text-sm', isActive ? 'bg-gold/10 text-gold' : 'text-zinc-700 dark:text-zinc-300')}>
                {item.label}
              </NavLink>
            ))}
            <button onClick={toggleTheme} className="mt-2 flex items-center gap-2 rounded-xl px-4 py-3 text-left text-sm text-zinc-700 dark:text-zinc-300">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />} 切换主题
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
