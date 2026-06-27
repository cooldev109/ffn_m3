import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const changeLang = (lang: string) => {
    i18n.changeLanguage(lang);
    setMobileOpen(false);
  };

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/produtos', label: t('nav.products') },
    { to: '/packs', label: t('nav.packs') },
    { to: '/objetivos', label: t('nav.goals') },
    { to: '/sobre', label: t('nav.about') },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background-50/95 backdrop-blur-md border-b border-background-200/50'
          : 'bg-transparent'
      }`}
    >
      <div className="w-full px-4 md:px-8">
        <nav className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2 shrink-0 group">
            <span className="text-2xl md:text-3xl font-bold font-heading tracking-tight text-foreground-100 group-hover:text-primary-400 transition-colors duration-300">
              FFN
            </span>
            <span className="hidden sm:block text-[10px] md:text-xs font-medium tracking-[0.2em] uppercase text-foreground-400 leading-tight group-hover:text-foreground-300 transition-colors duration-300">
              Full Force<br />Nutrition
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="relative text-sm font-medium text-foreground-300 hover:text-primary-400 transition-colors duration-300 underline-hover whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3 md:gap-4">
            <div className="hidden md:flex items-center gap-1 text-xs font-medium text-foreground-500">
              {['pt', 'en', 'de'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => changeLang(lang)}
                  className={`px-2 py-1 rounded transition-all duration-300 ${
                    i18n.language === lang
                      ? 'text-primary-400'
                      : 'hover:text-foreground-300 hover:scale-105'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>

            <Link
              to="/checkout"
              className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-background-100/60 hover:bg-primary-500/10 transition-all duration-300 group hover:scale-110"
            >
              <i className="ri-shopping-cart-line text-lg text-foreground-300 group-hover:text-primary-400 transition-colors duration-300" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center rounded-full bg-primary-500 text-[10px] font-bold text-background-50 animate-pulse">
                  {totalItems}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-background-100/60 hover:bg-background-200/60 transition-colors active:scale-95"
            >
              <i className={`ri-${mobileOpen ? 'close' : 'menu'}-line text-xl text-foreground-300`} />
            </button>
          </div>
        </nav>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-background-50/98 backdrop-blur-md border-b border-background-200/50 px-4 pb-6 pt-2 animate-reveal">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-foreground-300 hover:text-primary-400 transition-colors border-b border-background-200/30"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 pt-3">
              <span className="text-xs text-foreground-500">{t('common.language')}:</span>
              {['pt', 'en', 'de'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => changeLang(lang)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-300 ${
                    i18n.language === lang
                      ? 'bg-primary-500 text-background-50'
                      : 'bg-background-100 text-foreground-400 hover:bg-background-200 hover:scale-105'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}