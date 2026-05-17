import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

const LANGS = ['ca', 'es', 'en'];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { theme, toggle } = useTheme();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => setMenuOpen(false), [location]);

  const changeLang = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('oriol-lang', lang);
  };

  const navLinks = [
    { href: '/#work', label: t('nav.work') },
    { href: '/#editorial', label: t('nav.editorial') },
    { href: '/#about', label: t('nav.about') },
    { href: '/#contact', label: t('nav.contact') },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[var(--background)]/95 backdrop-blur-sm border-b border-[var(--border)]' : 'bg-transparent'
      }`}
      role="banner"
    >
      <nav
        className="flex items-center justify-between px-6 md:px-12 h-16"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          to="/"
          className="font-display text-sm font-medium tracking-widest uppercase text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
          aria-label="Oriol Roig — Inicio"
        >
          Oriol Roig
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="label-mono text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Controls */}
        <div className="flex items-center gap-4">
          {/* Language selector */}
          <div className="flex items-center gap-1" role="group" aria-label="Language selector">
            {LANGS.map((lang, i) => (
              <span key={lang} className="flex items-center">
                <button
                  onClick={() => changeLang(lang)}
                  className={`font-mono text-[10px] tracking-widest uppercase px-1 py-0.5 transition-colors ${
                    i18n.language === lang
                      ? 'text-[var(--foreground)]'
                      : 'text-[var(--foreground-muted)] hover:text-[var(--foreground)]'
                  }`}
                  aria-label={`Switch to ${lang.toUpperCase()}`}
                  aria-pressed={i18n.language === lang}
                >
                  {lang}
                </button>
                {i < LANGS.length - 1 && (
                  <span className="text-[var(--border)] mx-0.5 text-[10px]">|</span>
                )}
              </span>
            ))}
          </div>

          {/* Theme toggle */}
          <button
            onClick={toggle}
            className="p-1.5 text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className={`block w-5 h-px bg-[var(--foreground)] transition-all ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`block w-5 h-px bg-[var(--foreground)] transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-px bg-[var(--foreground)] transition-all ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[var(--background)] border-t border-[var(--border)] px-6 py-8">
          <ul className="flex flex-col gap-6" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-display-sm text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}