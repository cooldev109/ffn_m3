import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Footer() {
  const { t } = useTranslation();
  const { ref: footerRef, style: footerStyle } = useScrollReveal<HTMLElement>({ delay: 100 });

  const links = [
    { to: '/produtos', label: t('nav.products') },
    { to: '/packs', label: t('nav.packs') },
    { to: '/objetivos', label: t('nav.goals') },
    { to: '/sobre', label: t('nav.about') },
    { to: '/politicas', label: t('nav.policies') },
  ];

  const policyLinks = [
    { to: '/politicas', label: t('footer.shipping') },
    { to: '/politicas', label: t('footer.returns') },
    { to: '/politicas', label: t('footer.privacy') },
    { to: '/politicas', label: t('footer.terms') },
  ];

  return (
    <footer ref={footerRef} style={footerStyle} className="bg-background-100 border-t border-background-200/40">
      <div className="w-full px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          <div className="space-y-4">
            <div className="text-2xl font-bold font-heading text-foreground-100 hover:text-primary-400 transition-colors duration-300 cursor-default">
              FFN
            </div>
            <p className="text-sm text-foreground-500 leading-relaxed max-w-xs">
              {t('footer.tagline')}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-full bg-background-200/60 hover:bg-primary-500 transition-all duration-300 group hover:scale-110">
                <i className="ri-instagram-line text-foreground-400 group-hover:text-background-50 transition-colors duration-300" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-full bg-background-200/60 hover:bg-primary-500 transition-all duration-300 group hover:scale-110">
                <i className="ri-facebook-line text-foreground-400 group-hover:text-background-50 transition-colors duration-300" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-full bg-background-200/60 hover:bg-primary-500 transition-all duration-300 group hover:scale-110">
                <i className="ri-youtube-line text-foreground-400 group-hover:text-background-50 transition-colors duration-300" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground-200 mb-4 tracking-wide uppercase">
              {t('footer.links')}
            </h4>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.to + link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-foreground-500 hover:text-primary-400 transition-colors duration-300 underline-hover"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground-200 mb-4 tracking-wide uppercase">
              {t('footer.contact')}
            </h4>
            <ul className="space-y-2.5">
              <li className="text-sm text-foreground-500">info@ffn-nutrition.com</li>
              <li className="text-sm text-foreground-500">+351 210 000 000</li>
            </ul>
            <h4 className="text-sm font-semibold text-foreground-200 mt-6 mb-3 tracking-wide uppercase">
              {t('footer.follow')}
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-sm text-foreground-500 hover:text-primary-400 transition-colors duration-300 underline-hover">
                  @ffn.nutrition
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background-200/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-foreground-600">
            {t('footer.copyright').replace('{{year}}', String(new Date().getFullYear()))}
          </p>
          <div className="flex items-center gap-4 flex-wrap">
            {policyLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="text-xs text-foreground-600 hover:text-foreground-400 transition-colors duration-300 underline-hover"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}