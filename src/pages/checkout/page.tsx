import { useState, FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { api } from '@/lib/api';

export default function Checkout() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postal_code: '',
    country: '',
    notes: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    // Check honeypot
    const formEl = e.target as HTMLFormElement;
    const honeypot = formEl.querySelector('input[name="website_alt"]') as HTMLInputElement;
    if (honeypot && honeypot.value.trim()) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const payload = {
        customer: {
          first_name: form.first_name,
          last_name: form.last_name,
          email: form.email,
          phone: form.phone,
          address: form.address,
          city: form.city,
          postal_code: form.postal_code,
          country: form.country,
          notes: form.notes || undefined,
        },
        items: items.map((item) => ({
          product_id: item.product_id,
          product_name: item.product_name,
          quantity: item.quantity,
          unit_price: item.unit_price,
        })),
        language: i18n.language as 'pt' | 'en' | 'de',
        total: totalPrice,
      };

      const response = await api.createOrder(payload);
      clearCart();
      navigate(`/confirmacao/${response.order_number}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="pt-24 md:pt-28 pb-20 md:pb-28">
        <div className="w-full px-4 md:px-8">
          <div className="max-w-md mx-auto text-center">
            <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-2xl bg-background-100 text-foreground-600 mb-6">
              <i className="ri-shopping-cart-line text-2xl" />
            </div>
            <h1 className="font-heading font-bold text-2xl text-foreground-100 mb-3">
              {t('cart.empty')}
            </h1>
            <p className="text-foreground-500 mb-6">
              {t('products.subtitle')}
            </p>
            <button
              onClick={() => navigate('/produtos')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-500 text-background-50 font-semibold text-sm hover:bg-primary-600 transition-colors"
            >
              {t('cart.continue')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 md:pt-28 pb-20 md:pb-28">
      <div className="w-full px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 md:mb-14">
            <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground-100 tracking-tight mb-3">
              {t('checkout.title')}
            </h1>
            <p className="text-foreground-500 text-base md:text-lg">
              {t('checkout.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-12">
            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-foreground-300 mb-1.5">
                      {t('checkout.firstName')} <span className="text-primary-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="first_name"
                      value={form.first_name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-background-100 border border-background-200/50 text-foreground-100 placeholder:text-foreground-700 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground-300 mb-1.5">
                      {t('checkout.lastName')} <span className="text-primary-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="last_name"
                      value={form.last_name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-background-100 border border-background-200/50 text-foreground-100 placeholder:text-foreground-700 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-foreground-300 mb-1.5">
                      {t('checkout.email')} <span className="text-primary-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-background-100 border border-background-200/50 text-foreground-100 placeholder:text-foreground-700 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground-300 mb-1.5">
                      {t('checkout.phone')} <span className="text-primary-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-background-100 border border-background-200/50 text-foreground-100 placeholder:text-foreground-700 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground-300 mb-1.5">
                    {t('checkout.address')} <span className="text-primary-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-background-100 border border-background-200/50 text-foreground-100 placeholder:text-foreground-700 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-foreground-300 mb-1.5">
                      {t('checkout.city')} <span className="text-primary-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-background-100 border border-background-200/50 text-foreground-100 placeholder:text-foreground-700 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground-300 mb-1.5">
                      {t('checkout.postalCode')} <span className="text-primary-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="postal_code"
                      value={form.postal_code}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-background-100 border border-background-200/50 text-foreground-100 placeholder:text-foreground-700 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground-300 mb-1.5">
                      {t('checkout.country')} <span className="text-primary-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="country"
                      value={form.country}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-background-100 border border-background-200/50 text-foreground-100 placeholder:text-foreground-700 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground-300 mb-1.5">
                    {t('checkout.notes')}
                  </label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    rows={3}
                    maxLength={500}
                    placeholder={t('checkout.notesPlaceholder')}
                    className="w-full px-4 py-3 rounded-lg bg-background-100 border border-background-200/50 text-foreground-100 placeholder:text-foreground-700 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all resize-none"
                  />
                  <p className="mt-1 text-xs text-foreground-700 text-right">
                    {form.notes.length}/500
                  </p>
                </div>

                <input
                  type="text"
                  name="website_alt"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hp-field"
                />

                {error && (
                  <div className="p-4 rounded-lg bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-primary-500 text-background-50 font-semibold text-sm hover:bg-primary-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <i className="ri-loader-4-line animate-spin" />
                      {t('common.loading')}
                    </>
                  ) : (
                    <>
                      {t('checkout.submit')}
                      <i className="ri-arrow-right-line" />
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="lg:col-span-2">
              <div className="sticky top-28 rounded-2xl bg-background-100 border border-background-200/30 p-5 md:p-6">
                <h2 className="font-heading font-bold text-lg text-foreground-100 mb-5">
                  {t('cart.title')}
                </h2>
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.product_id} className="flex items-center gap-3">
                      <img
                        src={item.main_image}
                        alt={item.product_name}
                        className="w-14 h-14 rounded-lg object-cover object-top bg-background-50 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground-100 truncate">
                          {item.product_name}
                        </p>
                        <p className="text-xs text-foreground-500">
                          {item.quantity} x {t('common.eur')}{item.unit_price}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-foreground-100">
                        {t('common.eur')}{(item.quantity * item.unit_price).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-background-200/30 flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground-300">{t('checkout.total')}</span>
                  <span className="font-heading font-bold text-xl text-foreground-100">
                    {t('common.eur')}{totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}