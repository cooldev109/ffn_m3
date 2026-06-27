import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { useApi } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { mockProducts } from '@/mocks/products';
import type { Product } from '@/types/api';
import { useCart } from '@/context/CartContext';

export default function ProductDetail() {
  const { t } = useTranslation();
  const { slug } = useParams<{ slug: string }>();
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const { data: product, loading, error } = useApi<Product>(
    () => {
      if (!slug) throw new Error('No slug');
      return api.getProduct(slug);
    },
    mockProducts.find((p) => p.slug === slug) || mockProducts[0]
  );

  useEffect(() => {
    setQty(1);
    setAdded(false);
    setActiveImage(0);
  }, [slug]);

  const handleAdd = () => {
    if (!product || product.stock <= 0) return;
    addItem({
      product_id: product.id,
      product_name: product.name,
      unit_price: product.promo_price ?? product.price,
      main_image: product.main_image,
      slug: product.slug,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const images = product ? [product.main_image, ...product.gallery] : [];
  const stockLabel = product
    ? product.stock > 10
      ? t('productDetail.stock')
      : product.stock > 0
        ? t('productDetail.lowStock')
        : t('productDetail.noStock')
    : '';

  if (loading) {
    return (
      <div className="pt-24 md:pt-28 pb-20">
        <div className="w-full px-4 md:px-8">
          <div className="max-w-6xl mx-auto animate-pulse">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <div className="aspect-square rounded-2xl bg-background-100" />
              <div className="space-y-4">
                <div className="h-8 bg-background-100 rounded w-3/4" />
                <div className="h-4 bg-background-100 rounded w-1/2" />
                <div className="h-20 bg-background-100 rounded" />
                <div className="h-12 bg-background-100 rounded w-1/3" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="pt-24 md:pt-28 pb-20 text-center">
        <p className="text-foreground-500">{t('common.error')}</p>
      </div>
    );
  }

  return (
    <div className="pt-24 md:pt-28 pb-20 md:pb-28">
      <div className="w-full px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <Link
            to="/produtos"
            className="inline-flex items-center gap-2 text-sm text-foreground-500 hover:text-primary-400 transition-colors mb-6"
          >
            <i className="ri-arrow-left-line" />
            {t('productDetail.back')}
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <div className="relative aspect-square rounded-2xl bg-background-100 overflow-hidden mb-4">
                <img
                  src={images[activeImage]}
                  alt={product.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors shrink-0 ${
                        activeImage === idx
                          ? 'border-primary-500'
                          : 'border-transparent hover:border-background-300'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.name} ${idx + 1}`}
                        className="w-full h-full object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3">
                {product.is_new && (
                  <span className="px-2.5 py-1 rounded-md bg-primary-500 text-[10px] font-bold text-background-50 uppercase tracking-wider">
                    {t('products.new')}
                  </span>
                )}
                {product.is_premium && (
                  <span className="px-2.5 py-1 rounded-md bg-accent-500 text-[10px] font-bold text-background-50 uppercase tracking-wider">
                    {t('products.premium')}
                  </span>
                )}
                <span className={`text-xs font-medium ${
                  product.stock > 10 ? 'text-primary-400' : product.stock > 0 ? 'text-primary-500' : 'text-foreground-600'
                }`}>
                  {stockLabel}
                </span>
              </div>

              <h1 className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl text-foreground-100 tracking-tight mb-4">
                {product.name}
              </h1>

              <p className="text-foreground-500 text-base leading-relaxed mb-6">
                {product.description}
              </p>

              <div className="flex items-baseline gap-3 mb-8">
                <span className="font-heading font-bold text-3xl text-foreground-100">
                  {t('common.eur')}{product.promo_price ?? product.price}
                </span>
                {product.promo_price && (
                  <span className="text-lg text-foreground-600 line-through">
                    {t('common.eur')}{product.price}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 mb-8">
                <div className="flex items-center border border-background-200/50 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-10 h-10 flex items-center justify-center text-foreground-400 hover:bg-background-200/50 transition-colors"
                  >
                    <i className="ri-subtract-line" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold text-foreground-100">
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="w-10 h-10 flex items-center justify-center text-foreground-400 hover:bg-background-200/50 transition-colors"
                  >
                    <i className="ri-add-line" />
                  </button>
                </div>

                <button
                  onClick={handleAdd}
                  disabled={product.stock <= 0}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary-500 text-background-50 font-semibold text-sm hover:bg-primary-600 transition-colors disabled:bg-background-300 disabled:text-foreground-700 disabled:cursor-not-allowed"
                >
                  {added ? (
                    <>
                      <i className="ri-check-line" />
                      {t('productDetail.added')}
                    </>
                  ) : (
                    <>
                      <i className="ri-shopping-cart-line" />
                      {t('products.addToCart')}
                    </>
                  )}
                </button>
              </div>

              {product.benefits.length > 0 && (
                <div className="mb-8">
                  <h3 className="font-heading font-bold text-lg text-foreground-100 mb-3">
                    {t('productDetail.benefits')}
                  </h3>
                  <ul className="space-y-2">
                    {product.benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-foreground-500">
                        <i className="ri-check-line text-primary-400 mt-0.5 shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {product.ingredients && (
                <div className="mb-8">
                  <h3 className="font-heading font-bold text-lg text-foreground-100 mb-3">
                    {t('productDetail.ingredients')}
                  </h3>
                  <p className="text-sm text-foreground-500 leading-relaxed">
                    {product.ingredients}
                  </p>
                </div>
              )}

              {product.how_to_use && (
                <div>
                  <h3 className="font-heading font-bold text-lg text-foreground-100 mb-3">
                    {t('productDetail.howToUse')}
                  </h3>
                  <p className="text-sm text-foreground-500 leading-relaxed">
                    {product.how_to_use}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}