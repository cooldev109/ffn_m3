import { useState, FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function NewsletterSection() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const { ref, style } = useScrollReveal<HTMLElement>({ delay: 100 });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Honeypot check
    const honeypot = formData.get('website_alt');
    if (honeypot && String(honeypot).trim() !== '') {
      setSubmitted(true);
      return;
    }

    if (!email.trim()) return;

    setSubmitting(true);
    try {
      const body = new URLSearchParams();
      body.append('email', email.trim());
      await fetch('https://readdy.ai/api/form/d8vet9q181e9e92u8rp0', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      setSubmitted(true);
    } catch {
      setError(t('newsletter.error') || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section ref={ref} style={style} className="relative py-24 md:py-36 bg-background-50 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/3 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-500/3 rounded-full blur-3xl" />
      </div>

      {/* Top divider diagonal */}
      <div className="absolute top-0 left-0 right-0 h-12 bg-background-100" style={{ clipPath: 'polygon(0 0, 100% 100%, 0 100%)' }} />

      <div className="relative z-10 w-full px-4 md:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-20 h-20 mx-auto flex items-center justify-center rounded-2xl bg-primary-500/10 text-primary-400 mb-8 group hover:bg-primary-500/20 transition-all duration-300">
            <i className="ri-mail-send-line text-3xl group-hover:scale-110 transition-transform duration-300" />
          </div>
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground-100 tracking-tight mb-4">
            {t('newsletter.title')}
          </h2>
          <p className="text-base md:text-lg text-foreground-500 mb-10 max-w-lg mx-auto">
            {t('newsletter.subtitle')}
          </p>

          {submitted ? (
            <div className="flex items-center justify-center gap-3 text-primary-400 font-semibold animate-reveal py-4">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary-500/10">
                <i className="ri-check-line text-xl" />
              </div>
              <span>{t('newsletter.success')}</span>
            </div>
          ) : (
            <form
              data-readdy-form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('newsletter.placeholder')}
                required
                className="w-full sm:flex-1 px-5 py-4 rounded-xl bg-background-100 border border-background-200/50 text-foreground-100 placeholder:text-foreground-700 text-sm focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all duration-300 hover:border-background-300/60"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-primary-500 text-background-50 font-bold text-sm hover:bg-primary-600 transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 whitespace-nowrap cursor-pointer"
              >
                {submitting ? (
                  <i className="ri-loader-4-line animate-spin" />
                ) : (
                  t('newsletter.button')
                )}
              </button>
              {/* Honeypot */}
              <input
                type="text"
                name="website_alt"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hp-field"
              />
            </form>
          )}

          {error && (
            <p className="mt-3 text-sm text-red-400">{error}</p>
          )}

          <p className="mt-4 text-xs text-foreground-700">
            {t('newsletter.privacy')}
          </p>
        </div>
      </div>
    </section>
  );
}