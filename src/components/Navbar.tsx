import { useEffect, useState } from 'react';
import { Code2, Download, Menu, Moon, Sun, X } from 'lucide-react';
import { profile, navLinks } from '@/lib/data';

type Theme = 'dark' | 'light';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme') as Theme | null;
    const nextTheme: Theme = savedTheme === 'light' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.classList.toggle('theme-light', nextTheme === 'light');

    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const sections = ['home', ...navLinks.map((link) => link.href.slice(1))];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.4, 0.8] });
    sections.forEach((section) => { const element = document.getElementById(section); if (element) observer.observe(element); });

    return () => { window.removeEventListener('scroll', onScroll); observer.disconnect(); };
  }, []);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('portfolio-theme', nextTheme);
    document.documentElement.classList.toggle('theme-light', nextTheme === 'light');
  };

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'nav-scrolled' : 'py-4'}`}>
      <nav className="section-container flex items-center justify-between" aria-label="Main navigation">
        <a href="#home" className="flex items-center gap-2.5 group" onClick={closeMenu}>
          <span className="w-9 h-9 rounded-xl bg-accent flex items-center justify-center group-hover:rotate-6 transition-transform"><Code2 className="w-5 h-5 text-ink-950" strokeWidth={2.5} /></span>
          <span className="font-display font-bold text-lg text-white">Darshan<span className="text-accent">.</span></span>
        </a>
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => <a key={link.href} href={link.href} className={`nav-link ${activeSection === link.href.slice(1) ? 'nav-link-active' : ''}`}>{link.label}</a>)}
        </div>
        <div className="hidden md:flex items-center gap-2">
          <button type="button" onClick={toggleTheme} className="icon-button" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} aria-pressed={theme === 'light'}>{theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}</button>
          <a href={profile.resume} download className="btn-primary text-sm py-2.5"><Download className="w-4 h-4" /> Resume</a>
        </div>
        <button type="button" className="md:hidden icon-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen}>{mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}</button>
      </nav>
      <div className={`md:hidden mobile-menu ${mobileOpen ? 'mobile-menu-open' : ''}`}>
        <div className="section-container py-5 flex flex-col gap-3">
          {navLinks.map((link) => <a key={link.href} href={link.href} onClick={closeMenu} className={`mobile-nav-link ${activeSection === link.href.slice(1) ? 'text-accent' : ''}`}>{link.label}</a>)}
          <div className="flex items-center gap-3 pt-2"><a href={profile.resume} download onClick={closeMenu} className="btn-primary text-sm"><Download className="w-4 h-4" /> Download Resume</a><button type="button" onClick={toggleTheme} className="icon-button" aria-label="Toggle theme">{theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}</button></div>
        </div>
      </div>
    </header>
  );
}
