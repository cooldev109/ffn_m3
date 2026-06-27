import { useState, useEffect, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const slides = [
  {
    image: 'https://storage.readdy-site.link/project_files/4b8334a3-e9f6-4e59-97d4-b3ed80f83808/a9fb44be-68e1-41fc-a8cf-f8fb22d337fe_compressed_hero-products-lineup.webp',
    alt: 'FFN Full Force Nutrition premium product lineup on dark background',
    taglineKey: 'hero.slide1.tagline',
    titleKey: 'hero.slide1.title',
    subtitleKey: 'hero.slide1.subtitle',
  },
  {
    image: 'https://readdy.ai/api/search-image?query=Close-up%20product%20photography%20of%20a%20premium%20black%20supplement%20shaker%20bottle%20with%20orange%20accents%20held%20by%20a%20Black%20athlete%20with%20toned%20arms%2C%20the%20shaker%20is%20the%20main%20subject%20in%20sharp%20focus%20dominating%20the%20foreground%2C%20hands%20visible%20holding%20the%20product%2C%20dark%20moody%20gym%20background%20with%20soft%20warm%20amber%20bokeh%20lighting%2C%20shallow%20depth%20of%20field%20with%20product%20sharp%20and%20background%20blurred%2C%20premium%20dark%20aesthetic%2C%20editorial%20sports%20nutrition%20product%20photography%2C%20clean%20composition%2C%20the%20product%20is%20the%20undeniable%20visual%20hero%2C%20no%20text%2C%20no%20logos&width=1600&height=900&seq=ffn-hero-slide2-product-in-hand-v3&orientation=landscape',
    alt: 'FFN premium supplement shaker held prominently, product-focused shot on dark background',
    taglineKey: 'hero.slide2.tagline',
    titleKey: 'hero.slide2.title',
    subtitleKey: 'hero.slide2.subtitle',
  },
  {
    image: 'https://readdy.ai/api/search-image?query=Premium%20sports%20nutrition%20laboratory%20scene%20with%20dark%20background%2C%20molecular%20structures%20floating%20in%20space%2C%20glass%20beakers%20with%20orange%20liquid%20on%20a%20sleek%20black%20surface%2C%20soft%20dramatic%20lighting%20with%20warm%20accents%2C%20scientific%20yet%20luxurious%20aesthetic%2C%20clean%20minimal%20composition%2C%20no%20text%2C%20no%20labels%2C%20editorial%20product%20photography%20style%20with%20rich%20dark%20tones%20and%20amber%20highlights&width=1600&height=900&seq=ffn-hero-slide3-science-v2&orientation=landscape',
    alt: 'Premium sports nutrition science and ingredients on dark background',
    taglineKey: 'hero.slide3.tagline',
    titleKey: 'hero.slide3.title',
    subtitleKey: 'hero.slide3.subtitle',
  },
  {
    image: 'https://readdy.ai/api/search-image?query=Premium%20commercial%20beauty%20wellness%20photography%20hyperrealistic%20wide%20cinematic%20crop%20two%20confident%20radiant%20diverse%20women%20one%20European%20with%20fair%20skin%20one%20African%20with%20deep%20skin%20tone%20healthy%20glowing%20skin%20natural%20hair%20calm%20aspirational%20expression%20soft%20natural%20beauty%20minimal%20makeup%20deep%20charcoal%20background%20warm%20orange%20rimlight%20hex%20F97316%20soft%20golden%20glow%20illumination%20delicate%20dried%20flowers%20and%20botanicals%20scattered%20elegantly%20beauty%20from%20within%20aesthetic%20left%20third%20of%20composition%20falls%20into%20deep%20shadow%20negative%20space%20editorial%20highend%20skincare%20campaign%20look%20no%20products%20no%20packaging%20no%20text%20no%20logos%20pure%20brand%20mood%20photorealistic%20premium%20warm%20amber%20tones&width=1600&height=900&seq=ffn-hero-beauty-mood-v3&orientation=landscape',
    alt: 'Two diverse women in editorial beauty portrait, warm orange rim-light on charcoal background, left third in shadow for headline placement',
    taglineKey: 'hero.slide4.tagline',
    titleKey: 'hero.slide4.title',
    subtitleKey: 'hero.slide4.subtitle',
  },
];

const AUTO_PLAY_INTERVAL = 5000;

export default function HeroSection() {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrent(index);
      setTimeout(() => setIsTransitioning(false), 700);
    },
    [isTransitioning],
  );

  const next = useCallback(() => {
    goTo((current + 1) % slides.length);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length);
  }, [current, goTo]);

  useEffect(() => {
    intervalRef.current = setInterval(next, AUTO_PLAY_INTERVAL);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [next]);

  const pauseAutoPlay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const resumeAutoPlay = () => {
    pauseAutoPlay();
    intervalRef.current = setInterval(next, AUTO_PLAY_INTERVAL);
  };

  const slide = slides[current];

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0"
        onMouseEnter={pauseAutoPlay}
        onMouseLeave={resumeAutoPlay}
      >
        {slides.map((s, i) => (
          <img
            key={s.image}
            src={s.image}
            alt={s.alt}
            className="absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-700 ease-in-out"
            style={{ opacity: i === current ? 1 : 0 }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      <div className="relative z-10 w-full px-4 md:px-8 text-center">
        <div
          className="transition-all duration-500 ease-out"
          style={{
            opacity: isTransitioning ? 0 : 1,
            transform: isTransitioning ? 'translateY(12px)' : 'translateY(0)',
          }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-foreground-300/30 bg-black/20 backdrop-blur-sm mb-6 md:mb-8">
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
            <span className="text-xs md:text-sm font-medium tracking-wide text-foreground-100 uppercase">
              {t(slide.taglineKey)}
            </span>
          </div>

          <h1 className="font-heading font-bold text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-foreground-100 leading-[1.1] tracking-tight whitespace-pre-line">
            {t(slide.titleKey)}
          </h1>

          <p className="mt-6 md:mt-8 text-base md:text-lg text-foreground-300 max-w-2xl mx-auto leading-relaxed">
            {t(slide.subtitleKey)}
          </p>

          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/produtos"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary-500 text-background-50 font-semibold text-sm tracking-wide hover:bg-primary-600 transition-colors whitespace-nowrap"
            >
              {t('hero.cta')}
              <i className="ri-arrow-right-line" />
            </Link>
            <Link
              to="#lines"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-foreground-300/30 text-foreground-200 font-semibold text-sm tracking-wide hover:bg-foreground-300/10 transition-colors whitespace-nowrap"
            >
              {t('lines.heading')}
            </Link>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={prev}
        className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full border border-foreground-300/30 bg-black/30 backdrop-blur-sm text-foreground-200 hover:bg-black/50 hover:text-foreground-100 transition-all flex items-center justify-center cursor-pointer"
        aria-label="Previous slide"
      >
        <i className="ri-arrow-left-line text-lg" />
      </button>

      <button
        type="button"
        onClick={next}
        className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full border border-foreground-300/30 bg-black/30 backdrop-blur-sm text-foreground-200 hover:bg-black/50 hover:text-foreground-100 transition-all flex items-center justify-center cursor-pointer"
        aria-label="Next slide"
      >
        <i className="ri-arrow-right-line text-lg" />
      </button>

      <div className="absolute bottom-20 md:bottom-24 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            className="group p-1 cursor-pointer"
            aria-label={`Go to slide ${i + 1}`}
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                i === current
                  ? 'w-6 h-2 bg-primary-500'
                  : 'w-2 h-2 bg-foreground-500/50 hover:bg-foreground-300'
              }`}
            />
          </button>
        ))}
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-foreground-500 animate-bounce">
        <span className="text-xs tracking-widest uppercase">{t('hero.scroll')}</span>
        <i className="ri-arrow-down-line text-lg" />
      </div>
    </section>
  );
}