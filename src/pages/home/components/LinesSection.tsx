import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useApi } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { mockProductLines } from '@/mocks/products';
import type { ProductLine } from '@/types/api';

export default function LinesSection() {
  const { t } = useTranslation();
  const { data: lines } = useApi<ProductLine[]>(
    () => api.getProductLines(),
    mockProductLines
  );

  const isLinePublic = (lineId: number) => {
    const found = lines?.find((l) => l.id === lineId);
    return found?.is_public ?? (lineId === 1);
  };

  return (
    <section id="lines" className="relative py-24 md:py-36 bg-background-50 overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/3 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-500/3 rounded-full blur-3xl animate-float-delayed" />

      <div className="relative z-10 w-full px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 md:mb-20">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary-500/20 bg-primary-500/5 text-primary-400 text-xs font-semibold tracking-wider uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-400" />
              {t('lines.heading')}
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-foreground-100 tracking-tight max-w-2xl">
              {t('lines.subheading')}
            </h2>
          </div>

          {/* Staggered overlapping layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Sportline — featured, larger */}
            <div className="lg:col-span-3 mb-4">
              <div className="relative rounded-3xl overflow-hidden border border-background-200/40 bg-background-100/80 glass-card group transition-all duration-500 hover:border-primary-500/20">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  {/* Image side */}
                  <div className="relative h-64 lg:h-full min-h-[320px] overflow-hidden">
                    <img
                      src="https://readdy.ai/api/search-image?query=Intense%20dark%20gym%20scene%20with%20dramatic%20orange%20accent%20lighting%2C%20athlete%20silhouette%20lifting%20heavy%20weights%2C%20chalk%20dust%20floating%2C%20premium%20dark%20aesthetic%2C%20cinematic%20moody%20atmosphere%20with%20warm%20orange%20highlights%20on%20black%20background%2C%20editorial%20fitness%20photography%20style%2C%20no%20text%2C%20no%20logos&width=800&height=500&seq=ffn-line-sportline-01&orientation=landscape"
                      alt="FFN Sportline high-performance training scene"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
                    <span className="absolute top-6 left-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500 text-background-50 text-sm font-bold tracking-wider uppercase">
                      <span className="w-2 h-2 rounded-full bg-background-50 animate-pulse" />
                      {t('lines.sportline.status')}
                    </span>
                  </div>

                  {/* Content side */}
                  <div className="p-8 md:p-10 lg:p-12 flex flex-col justify-center">
                    <h3 className="font-heading font-bold text-3xl md:text-4xl text-foreground-100 mb-3">
                      {t('lines.sportline.name')}
                    </h3>
                    <p className="text-base text-foreground-500 leading-relaxed mb-6 max-w-md">
                      {t('lines.sportline.description')}
                    </p>

                    {/* Focus areas as inline pills */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {[
                        t('lines.sportline.focus1'),
                        t('lines.sportline.focus2'),
                        t('lines.sportline.focus3'),
                        t('lines.sportline.focus4'),
                      ].map((area) => (
                        <span
                          key={area}
                          className="inline-flex px-3 py-1.5 rounded-full text-xs font-semibold border border-primary-500/20 bg-primary-500/5 text-primary-400"
                        >
                          {area}
                        </span>
                      ))}
                    </div>

                    {/* Highlights */}
                    <div className="space-y-3 mb-8">
                      {[
                        t('lines.sportline.highlight1'),
                        t('lines.sportline.highlight2'),
                        t('lines.sportline.highlight3'),
                      ].map((h, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-6 h-6 flex items-center justify-center rounded-full bg-primary-500/10 text-primary-400 shrink-0">
                            <i className="ri-check-line text-xs" />
                          </div>
                          <span className="text-sm text-foreground-400">{h}</span>
                        </div>
                      ))}
                    </div>

                    <Link
                      to="/produtos"
                      className="inline-flex items-center gap-2 self-start px-8 py-4 rounded-xl bg-primary-500 text-background-50 font-bold text-sm tracking-wide hover:bg-primary-600 transition-all hover:scale-105 active:scale-95 whitespace-nowrap"
                    >
                      {t('lines.sportline.cta')}
                      <i className="ri-arrow-right-line text-lg" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Health & Vitality */}
            <div className="lg:col-span-1 lg:translate-y-0">
              <ComingSoonCard
                image="https://readdy.ai/api/search-image?query=Serene%20wellness%20scene%20with%20dark%20background%20and%20soft%20electric%20blue%20accent%20lighting%2C%20natural%20elements%20like%20green%20leaves%20and%20water%20droplets%2C%20minimal%20composition%2C%20premium%20dark%20aesthetic%20with%20blue%20and%20teal%20highlights%2C%20calm%20and%20balanced%20atmosphere%2C%20editorial%20product%20photography%20style%2C%20no%20text%2C%20no%20logos&width=600&height=400&seq=ffn-line-health-new-02&orientation=landscape"
                status={t('lines.healthVitality.status')}
                name={t('lines.healthVitality.name')}
                description={t('lines.healthVitality.description')}
                focusAreas={[
                  t('lines.healthVitality.focus1'),
                  t('lines.healthVitality.focus2'),
                  t('lines.healthVitality.focus3'),
                  t('lines.healthVitality.focus4'),
                  t('lines.healthVitality.focus5'),
                ]}
                cta={t('lines.healthVitality.cta')}
                isPublic={isLinePublic(2)}
              />
            </div>

            {/* Beauty */}
            <div className="lg:col-span-1 lg:-translate-y-8">
              <ComingSoonCard
                image="https://readdy.ai/api/search-image?query=Elegant%20beauty%20and%20skincare%20scene%20with%20dark%20background%20and%20soft%20electric%20blue%20accent%20lighting%2C%20luxurious%20minimal%20composition%20with%20subtle%20shimmer%20and%20dewdrops%2C%20premium%20dark%20aesthetic%2C%20clean%20and%20refined%20atmosphere%2C%20editorial%20cosmetic%20photography%20style%2C%20no%20text%2C%20no%20logos&width=600&height=400&seq=ffn-line-beauty-new-03&orientation=landscape"
                status={t('lines.beauty.status')}
                name={t('lines.beauty.name')}
                description={t('lines.beauty.description')}
                focusAreas={[
                  t('lines.beauty.focus1'),
                  t('lines.beauty.focus2'),
                  t('lines.beauty.focus3'),
                  t('lines.beauty.focus4'),
                ]}
                cta={t('lines.beauty.cta')}
                isPublic={isLinePublic(3)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ComingSoonCard({
  image,
  status,
  name,
  description,
  focusAreas,
  cta,
  isPublic,
}: {
  image: string;
  status: string;
  name: string;
  description: string;
  focusAreas: string[];
  cta: string;
  isPublic: boolean;
}) {
  return (
    <div className="group relative rounded-2xl overflow-hidden border border-background-200/30 bg-background-100/80 glass-card transition-all duration-500 hover:border-accent-500/20 hover:-translate-y-2 hover:shadow-lg flex flex-col h-full">
      <div className="relative h-44 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />
        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-accent-500/90 text-background-50 backdrop-blur-sm">
          <i className="ri-time-line text-sm" />
          {status}
        </span>
      </div>
      <div className="flex flex-col flex-1 p-6">
        <h3 className="font-heading font-bold text-xl text-foreground-100 mb-2">
          {name}
        </h3>
        <p className="text-sm text-foreground-500 leading-relaxed mb-4">
          {description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {focusAreas.slice(0, 5).map((area) => (
            <span
              key={area}
              className="inline-flex px-2.5 py-1 rounded-full text-xs font-medium border border-accent-500/20 bg-accent-500/5 text-accent-400"
            >
              {area}
            </span>
          ))}
        </div>
        <div className="mt-auto">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-lg text-sm font-semibold border border-accent-500/30 bg-accent-500/10 text-accent-400 hover:bg-accent-500/20 transition-all cursor-pointer whitespace-nowrap"
          >
            <i className="ri-notification-3-line" />
            {cta}
          </button>
        </div>
      </div>
    </div>
  );
}