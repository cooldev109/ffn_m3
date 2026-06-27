import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';

export default function Confirmation() {
  const { t } = useTranslation();
  const { orderNumber } = useParams<{ orderNumber: string }>();

  return (
    <div className="pt-24 md:pt-28 pb-20 md:pb-28">
      <div className="w-full px-4 md:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-primary-500/10 text-primary-400 mb-8">
            <i className="ri-check-double-line text-3xl" />
          </div>
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-foreground-100 tracking-tight mb-4">
            {t('confirmation.title')}
          </h1>
          <p className="text-base md:text-lg text-foreground-500 mb-8">
            {t('confirmation.subtitle')}
          </p>

          <div className="rounded-2xl bg-background-100 border border-background-200/30 p-6 md:p-8 mb-8">
            <p className="text-xs font-semibold text-foreground-600 uppercase tracking-wider mb-2">
              {t('confirmation.orderNumber')}
            </p>
            <p className="font-heading font-bold text-2xl md:text-3xl text-primary-400">
              {orderNumber || '---'}
            </p>
          </div>

          <p className="text-sm text-foreground-500 mb-8">
            {t('confirmation.contact')}
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-500 text-background-50 font-semibold text-sm hover:bg-primary-600 transition-colors"
          >
            <i className="ri-home-line" />
            {t('confirmation.backHome')}
          </Link>
        </div>
      </div>
    </div>
  );
}