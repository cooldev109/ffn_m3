import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function Goals() {
  const { t } = useTranslation();

  const goals = [
    {
      icon: 'ri-fire-line',
      title: t('goals.muscle'),
      desc: t('goals.muscleDesc'),
      color: 'primary',
      products: ['Whey Protein', 'Creatine Monohydrate'],
    },
    {
      icon: 'ri-flashlight-fill',
      title: t('goals.energy'),
      desc: t('goals.energyDesc'),
      color: 'accent',
      products: ['Pre-Workout', 'Electrolytes'],
    },
    {
      icon: 'ri-heart-pulse-line',
      title: t('goals.recovery'),
      desc: t('goals.recoveryDesc'),
      color: 'primary',
      products: ['EAA Amino', 'Hydration+'],
    },
    {
      icon: 'ri-run-line',
      title: t('goals.endurance'),
      desc: t('goals.enduranceDesc'),
      color: 'accent',
      products: ['Electrolytes', 'Hydration+'],
    },
  ];

  return (
    <div className="pt-24 md:pt-28 pb-20 md:pb-28">
      <div className="w-full px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 md:mb-14">
            <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground-100 tracking-tight mb-3">
              {t('goalsPage.title')}
            </h1>
            <p className="text-foreground-500 text-base md:text-lg">
              {t('goalsPage.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {goals.map((goal, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-background-100 border border-background-200/30 p-6 md:p-8 transition-all hover:border-primary-500/30"
              >
                <div
                  className={`w-14 h-14 flex items-center justify-center rounded-xl mb-6 ${
                    goal.color === 'primary'
                      ? 'bg-primary-500/10 text-primary-400'
                      : 'bg-accent-500/10 text-accent-400'
                  }`}
                >
                  <i className={`${goal.icon} text-2xl`} />
                </div>
                <h3 className="font-heading font-bold text-xl md:text-2xl text-foreground-100 mb-2">
                  {goal.title}
                </h3>
                <p className="text-sm text-foreground-500 mb-6">{goal.desc}</p>
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-foreground-600 uppercase tracking-wider">
                    Produtos recomendados
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {goal.products.map((prod, i) => (
                      <Link
                        key={i}
                        to="/produtos"
                        className="px-3 py-1.5 rounded-full bg-background-50 border border-background-200/30 text-xs font-medium text-foreground-400 hover:text-primary-400 hover:border-primary-500/30 transition-colors"
                      >
                        {prod}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}