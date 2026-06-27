import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <div className="relative mb-6">
        <span className="text-[8rem] md:text-[12rem] font-black font-heading text-background-200 leading-none">
          404
        </span>
      </div>
      <h1 className="text-2xl md:text-3xl font-bold text-foreground-100 mb-3">
        {t('error.404')}
      </h1>
      <p className="text-foreground-500 mb-8 max-w-md">
        {t('error.404Message')}
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-500 text-background-50 font-semibold text-sm hover:bg-primary-600 transition-colors"
      >
        <i className="ri-arrow-left-line" />
        {t('error.backHome')}
      </Link>
    </div>
  );
}