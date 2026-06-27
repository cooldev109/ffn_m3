import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useApi } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { mockCategories, mockProducts } from '@/mocks/products';
import { useStaggerReveal } from '@/hooks/useScrollReveal';
import type { Category } from '@/types/api';

const categoryImages: Record<string, { src: string; alt: string }> = {
  proteinas: {
    src: 'https://readdy.ai/api/search-image?query=Close%20up%20of%20defined%20athletic%20male%20torso%20with%20visible%20muscle%20definition%20and%20vascularity%2C%20dramatic%20chiaroscuro%20lighting%20from%20left%2C%20dark%20moody%20studio%20background%2C%20editorial%20fitness%20photography%2C%20sculptural%20human%20form%2C%20anatomical%20aesthetic%2C%20bronze%20skin%20tones%2C%20fine%20art%20quality%2C%20strength%20and%20power%20embodied&width=800&height=500&seq=cat-proteins-effect-v1&orientation=landscape',
    alt: 'Muscle recovery and growth',
  },
  creatina: {
    src: 'https://readdy.ai/api/search-image?query=Dramatic%20silhouette%20of%20athlete%20mid%20explosive%20jump%20against%20dark%20backdrop%2C%20chalk%20dust%20particles%20suspended%20in%20air%20catching%20rim%20light%2C%20raw%20power%20and%20explosive%20energy%2C%20editorial%20sports%20photography%2C%20high%20contrast%20black%20and%20white%20aesthetic%20with%20subtle%20warm%20undertones%2C%20athletic%20peak%20performance%2C%20dynamic%20motion%20frozen&width=600&height=400&seq=cat-creatine-effect-v1&orientation=landscape',
    alt: 'Explosive strength and power',
  },
  'pre-workout': {
    src: 'https://readdy.ai/api/search-image?query=Intense%20abstract%20energy%20visualization%20with%20flowing%20amber%20and%20crimson%20light%20streaks%20cutting%20through%20darkness%2C%20particle%20explosion%20effect%2C%20dynamic%20neural%20energy%20aesthetic%2C%20dark%20atmospheric%20background%2C%20cinematic%20abstract%20art%2C%20power%20and%20focus%20visual%20metaphor%2C%20electric%20amber%20accents%2C%20motion%20blur%20trails&width=600&height=400&seq=cat-preworkout-effect-v1&orientation=landscape',
    alt: 'Energy and mental focus',
  },
  aminoacidos: {
    src: 'https://readdy.ai/api/search-image?query=Serene%20abstract%20visualization%20of%20cellular%20repair%20and%20renewal%2C%20flowing%20golden%20amber%20liquid%20light%20weaving%20through%20dark%20organic%20textures%2C%20healing%20and%20regeneration%20metaphor%2C%20warm%20honey%20and%20copper%20tones%2C%20dark%20depth%20background%2C%20fine%20art%20abstract%20photography%2C%20smooth%20fluid%20dynamics%2C%20restoration%20aesthetic&width=600&height=400&seq=cat-aminoacids-effect-v1&orientation=landscape',
    alt: 'Muscle recovery and regeneration',
  },
  hidratacao: {
    src: 'https://readdy.ai/api/search-image?query=Abstract%20close%20up%20of%20crystal%20clear%20water%20droplets%20on%20dark%20surface%20catching%20light%20like%20jewels%2C%20refreshing%20cool%20blue%20and%20teal%20undertones%20in%20darkness%2C%20pure%20hydration%20visual%20metaphor%2C%20macro%20photography%20aesthetic%2C%20pristine%20droplets%20with%20refraction%20sparkles%2C%20dark%20atmospheric%20background%2C%20vitality%20and%20refreshment&width=600&height=400&seq=cat-hydration-effect-v1&orientation=landscape',
    alt: 'Hydration and vitality',
  },
  acessorios: {
    src: 'https://readdy.ai/api/search-image?query=Artistic%20detail%20shot%20of%20premium%20gym%20equipment%20textures%20and%20surfaces%2C%20matte%20black%20metal%2C%20brushed%20steel%2C%20and%20performance%20fabric%20in%20abstract%20geometric%20composition%2C%20dramatic%20side%20lighting%20casting%20long%20shadows%2C%20dark%20studio%20background%2C%20editorial%20minimalist%20lifestyle%20aesthetic%2C%20texture%20study%2C%20luxury%20training%20essentials&width=600&height=400&seq=cat-accessories-effect-v1&orientation=landscape',
    alt: 'Premium training gear and lifestyle',
  },
};

function getProductCountForCategory(categorySlug: string): number {
  return mockProducts.filter((p) => {
    const cat = mockCategories.find((c) => c.slug === categorySlug);
    return cat && p.category === cat.id;
  }).length;
}

export default function CategoriesSection() {
  const { t, i18n } = useTranslation();
  const { data: categories } = useApi<Category[]>(
    () => api.getCategories(),
    mockCategories
  );

  const activeCategories = categories?.filter((c) => c.active).sort((a, b) => a.order - b.order) ?? [];
  const displayCategories = activeCategories.slice(0, 6);
  const { setRef, getStyle } = useStaggerReveal<HTMLAnchorElement>(displayCategories.length, 80);

  const getCategoryName = (cat: Category) => {
    if (i18n.language === 'pt') return cat.name_pt;
    if (i18n.language === 'de') return cat.name_de;
    return cat.translations.en || cat.name_pt;
  };

  const cardSizes: Record<number, string> = {
    0: 'md:col-span-3 md:row-span-2',
    1: 'md:col-span-3 md:row-span-1',
    2: 'md:col-span-2 md:row-span-1',
    3: 'md:col-span-2 md:row-span-1',
    4: 'md:col-span-2 md:row-span-1',
    5: 'md:col-span-2 md:row-span-1',
  };

  return (
    <section className="relative py-24 md:py-36 bg-background-50 overflow-hidden">
      {/* Ambient glow accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/3 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-500/3 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3" />

      {/* Geometric line decoration */}
      <div className="absolute top-24 right-12 w-px h-48 bg-gradient-to-b from-transparent via-foreground-700/10 to-transparent hidden lg:block" />
      <div className="absolute top-24 right-28 w-px h-32 bg-gradient-to-b from-transparent via-foreground-700/10 to-transparent hidden lg:block" />

      <div className="relative z-10 w-full px-4 md:px-8 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 md:mb-20">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-500/15 bg-accent-500/3 text-accent-400 text-[11px] font-semibold tracking-[0.15em] uppercase mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-500/60" />
                {t('categories.title')}
              </span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground-50 tracking-tight leading-[1.15]">
                Find exactly what
                <br />
                <span className="text-primary-400">your body needs</span>
              </h2>
              <p className="mt-4 text-foreground-600 text-sm md:text-base max-w-md leading-relaxed">
                From high-performance proteins to daily essentials, every category is formulated with pharmaceutical-grade ingredients and third-party tested for purity.
              </p>
            </div>
            <Link
              to="/produtos"
              className="hidden lg:inline-flex items-center gap-2.5 mt-4 lg:mt-0 group text-sm font-semibold text-foreground-500 hover:text-foreground-100 transition-colors duration-300"
            >
              <span className="relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-foreground-500/30 after:transition-colors group-hover:after:bg-foreground-500/60">
                {t('categories.viewAll')}
              </span>
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-foreground-500/20 group-hover:border-foreground-500/40 group-hover:translate-x-0.5 transition-all duration-300">
                <i className="ri-arrow-right-line text-xs" />
              </span>
            </Link>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
            {displayCategories.map((cat, idx) => {
              const catImage = categoryImages[cat.slug];
              const productCount = getProductCountForCategory(cat.slug);
              const isLarge = idx === 0;

              return (
                <Link
                  key={cat.id}
                  ref={setRef(idx)}
                  style={getStyle(idx)}
                  to={`/produtos?category=${cat.slug}`}
                  className={`${cardSizes[idx] || ''} group relative rounded-2xl overflow-hidden border border-background-200/40 bg-background-100 transition-all duration-500 hover:-translate-y-1 hover:border-primary-500/15`}
                >
                  {/* Background image */}
                  {catImage && (
                    <div className="absolute inset-0">
                      <img
                        src={catImage.src}
                        alt={catImage.alt}
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      {/* Gradient overlays for text readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
                      <div className="absolute inset-0 bg-gradient-to-br from-black/25 via-transparent to-transparent" />
                    </div>
                  )}

                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col justify-end p-5 md:p-6 lg:p-8">
                    {/* Product count badge */}
                    <div className="absolute top-4 right-4 md:top-5 md:right-5 flex items-center gap-1.5 px-2.5 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/10 text-white/80 text-[11px] font-medium">
                      <span className="w-1 h-1 rounded-full bg-accent-500" />
                      {productCount} {productCount === 1 ? 'product' : 'products'}
                    </div>

                    {/* Category name */}
                    <div className={isLarge ? 'max-w-[70%]' : 'max-w-full'}>
                      <span className="block font-heading font-bold text-white text-base md:text-lg lg:text-xl leading-tight mb-1.5 group-hover:text-primary-400 transition-colors duration-300">
                        {getCategoryName(cat)}
                      </span>
                      {isLarge && (
                        <span className="block text-white/55 text-sm leading-relaxed line-clamp-2">
                          Premium {getCategoryName(cat).toLowerCase()} formulated with pharmaceutical-grade ingredients. Third-party tested for purity and potency.
                        </span>
                      )}
                    </div>

                    {/* Explore CTA — slides up on hover */}
                    <div className="mt-3 md:mt-4 flex items-center gap-2 text-white/60 group-hover:text-white/90 transition-all duration-300 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="text-xs font-semibold tracking-wide uppercase">Explore</span>
                      <i className="ri-arrow-right-line text-sm group-hover:translate-x-1 transition-transform duration-300" />
                    </div>

                    {/* Shimmer line on hover */}
                    <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Mobile view all link */}
          <div className="mt-8 text-center lg:hidden">
            <Link
              to="/produtos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground-500 hover:text-foreground-100 transition-colors"
            >
              {t('categories.viewAll')}
              <i className="ri-arrow-right-line" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}