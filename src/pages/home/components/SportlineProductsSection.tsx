import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { mockProducts } from '@/mocks/products';
import { useStaggerReveal } from '@/hooks/useScrollReveal';
import type { Product } from '@/types/api';
import { useCart } from '@/context/CartContext';

export default function SportlineProductsSection() {
  const { t } = useTranslation();
  const { addItem } = useCart();

  const sportlineProducts = useMemo(
    () => mockProducts.filter((p: Product) => p.active).slice(0, 4),
    []
  );
  const { setRef, getStyle } = useStaggerReveal<HTMLDivElement>(4, 100);

  return (
    <section className="relative py-24 md:py-36 bg-background-100 overflow-hidden">
      {/* Top accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-primary-500/15 to-transparent" />

      <div className="relative z-10 w-full px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 md:mb-20">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary-500/20 bg-primary-500/5 text-primary-400 text-xs font-semibold tracking-wider uppercase mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse" />
                {t('products.title')}
              </span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground-100 tracking-tight max-w-lg">
                {t('products.subtitle')}
              </h2>
            </div>
            <Link
              to="/produtos"
              className="hidden md:inline-flex items-center gap-2 mt-4 md:mt-0 text-sm font-semibold text-primary-400 hover:text-primary-300 transition-colors underline-hover"
            >
              {t('products.viewAll')}
              <i className="ri-arrow-right-line" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sportlineProducts.map((product, idx) => (
              <div
                key={product.id}
                ref={setRef(idx)}
                style={getStyle(idx)}
                className="group relative rounded-2xl overflow-hidden border border-background-200/30 bg-background-50 transition-all duration-500 hover:border-primary-500/20 hover:-translate-y-2"
              >
                <Link to={`/produtos/${product.slug}`} className="block">
                  <div className="relative aspect-square bg-background-100 overflow-hidden">
                    <img
                      src={product.main_image}
                      alt={product.name}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    {/* Hover overlay with quick-view */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                      <span className="px-4 py-2 rounded-full bg-background-50/90 text-foreground-950 text-xs font-semibold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 whitespace-nowrap">
                        Quick view
                      </span>
                    </div>
                    {product.is_new && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-primary-500 text-[10px] font-bold text-background-50 uppercase tracking-wider">
                        {t('products.new')}
                      </span>
                    )}
                    {product.is_premium && (
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-accent-500 text-[10px] font-bold text-background-50 uppercase tracking-wider">
                        {t('products.premium')}
                      </span>
                    )}
                  </div>
                </Link>
                <div className="p-4 md:p-5">
                  <Link to={`/produtos/${product.slug}`}>
                    <h3 className="font-heading font-bold text-base text-foreground-100 mb-1 line-clamp-2 group-hover:text-primary-400 transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-foreground-600 line-clamp-2 mb-3">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-2">
                      <span className="font-heading font-bold text-lg text-foreground-100">
                        {t('common.eur')}{product.promo_price ?? product.price}
                      </span>
                      {product.promo_price && (
                        <span className="text-sm text-foreground-600 line-through">
                          {t('common.eur')}{product.price}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() =>
                        addItem({
                          product_id: product.id,
                          product_name: product.name,
                          unit_price: product.promo_price ?? product.price,
                          main_image: product.main_image,
                          slug: product.slug,
                        })
                      }
                      disabled={product.stock <= 0}
                      className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary-500 text-background-50 hover:bg-primary-600 transition-all hover:scale-110 active:scale-95 disabled:bg-background-300 disabled:text-foreground-700 disabled:cursor-not-allowed disabled:hover:scale-100 shrink-0 cursor-pointer"
                    >
                      <i className="ri-add-line text-lg" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 md:hidden text-center">
            <Link
              to="/produtos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-400 hover:text-primary-300 transition-colors"
            >
              {t('products.viewAll')}
              <i className="ri-arrow-right-line" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}