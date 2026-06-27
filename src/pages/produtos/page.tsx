import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useApi } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { mockProducts, mockCategories } from '@/mocks/products';
import type { Product, Category } from '@/types/api';
import { useCart } from '@/context/CartContext';

export default function Products() {
  const { t, i18n } = useTranslation();
  const { addItem } = useCart();
  const { data: products, loading } = useApi<Product[]>(
    () => api.getProducts(),
    mockProducts
  );
  const { data: categories } = useApi<Category[]>(
    () => api.getCategories(),
    mockCategories
  );

  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const getCategoryName = (cat: Category) => {
    if (i18n.language === 'pt') return cat.name_pt;
    if (i18n.language === 'de') return cat.name_de;
    return cat.translations.en || cat.name_pt;
  };

  const filteredProducts = useMemo(() => {
    let list = products?.filter((p) => p.active) ?? [];
    if (activeCategory) {
      const cat = categories?.find((c) => c.slug === activeCategory);
      if (cat) {
        list = list.filter((p) => p.category === cat.id);
      }
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }
    return list;
  }, [products, activeCategory, categories, search]);

  return (
    <div className="pt-24 md:pt-28 pb-20 md:pb-28">
      <div className="w-full px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 md:mb-14">
            <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground-100 tracking-tight mb-3">
              {t('nav.products')}
            </h1>
            <p className="text-foreground-500 text-base md:text-lg">
              {t('products.subtitle')}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
            <div className="relative flex-1 w-full max-w-md">
              <i className="ri-search-line absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground-600" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('common.search')}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-background-100 border border-background-200/50 text-foreground-100 placeholder:text-foreground-700 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                activeCategory === null
                  ? 'bg-primary-500 text-background-50'
                  : 'bg-background-100 text-foreground-500 hover:text-foreground-300 border border-background-200/30'
              }`}
            >
              {t('common.filter')}
            </button>
            {categories?.filter((c) => c.active).map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.slug)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                  activeCategory === cat.slug
                    ? 'bg-primary-500 text-background-50'
                    : 'bg-background-100 text-foreground-500 hover:text-foreground-300 border border-background-200/30'
                }`}
              >
                {getCategoryName(cat)}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="rounded-2xl bg-background-100 border border-background-200/30 p-4 animate-pulse">
                  <div className="aspect-square rounded-xl bg-background-200 mb-4" />
                  <div className="h-5 bg-background-200 rounded mb-2 w-3/4" />
                  <div className="h-4 bg-background-200 rounded mb-4 w-1/2" />
                  <div className="h-10 bg-background-200 rounded" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <i className="ri-search-line text-4xl text-foreground-700 mb-4" />
              <p className="text-foreground-500">{t('products.noProducts')}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group rounded-2xl bg-background-100 border border-background-200/30 hover:border-primary-500/30 transition-all duration-300 overflow-hidden"
                >
                  <Link to={`/produtos/${product.slug}`} className="block">
                    <div className="relative aspect-square bg-background-50 overflow-hidden">
                      <img
                        src={product.main_image}
                        alt={product.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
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
                        className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary-500 text-background-50 hover:bg-primary-600 transition-colors disabled:bg-background-300 disabled:text-foreground-700 disabled:cursor-not-allowed shrink-0"
                      >
                        <i className="ri-add-line text-lg" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}