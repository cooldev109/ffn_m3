import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function ProductFinderSection() {
  const { t } = useTranslation();
  const { ref, style } = useScrollReveal<HTMLElement>({ delay: 100 });

  return (
    <section ref={ref} style={style} className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-background-50 to-accent-500/10" />
      <div className="relative w-full px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary-500/30 bg-primary-500/5 mb-6 hover:bg-primary-500/10 transition-colors duration-300">
            <i className="ri-sparkling-line text-primary-400 animate-pulse" />
            <span className="text-xs font-semibold tracking-wide text-primary-400 uppercase">
              {t('common.comingSoon')}
            </span>
          </div>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground-100 tracking-tight mb-4">
            {t('productFinder.title')}
          </h2>
          <p className="text-base md:text-lg text-foreground-500 max-w-2xl mx-auto mb-10">
            {t('productFinder.subtitle')}
          </p>
          <Link
            to="/produtos"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary-500 text-background-50 font-semibold text-sm tracking-wide hover:bg-primary-600 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            {t('productFinder.cta')}
            <i className="ri-arrow-right-line" />
          </Link>
        </div>
      </div>
    </section>
  );
}