import { useTranslation } from 'react-i18next';

export default function Offline() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <div className="w-20 h-20 flex items-center justify-center rounded-full bg-background-100 text-foreground-600 mb-6">
        <i className="ri-wifi-off-line text-3xl" />
      </div>
      <h1 className="font-heading font-bold text-2xl md:text-3xl text-foreground-100 mb-3">
        {t('error.offline')}
      </h1>
      <p className="text-foreground-500 mb-8 max-w-md">
        {t('error.offlineMessage')}
      </p>
      <button
        onClick={() => window.location.reload()}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary-500 text-background-50 font-semibold text-sm hover:bg-primary-600 transition-colors"
      >
        <i className="ri-refresh-line" />
        {t('error.retry')}
      </button>
    </div>
  );
}