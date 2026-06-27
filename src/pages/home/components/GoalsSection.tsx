import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function GoalsSection() {
  const { t } = useTranslation();

  const goals = [
    {
      icon: 'ri-fire-line',
      emoji: '',
      title: t('goals.muscle'),
      desc: t('goals.muscleDesc'),
      color: 'primary' as const,
      image: 'https://readdy.ai/api/search-image?query=Muscular%20athlete%20doing%20heavy%20weight%20training%20in%20dark%20gym%2C%20dramatic%20orange%20accent%20lighting%20highlighting%20muscle%20definition%2C%20intense%20workout%20atmosphere%2C%20premium%20dark%20aesthetic%2C%20cinematic%20fitness%20photography%20with%20moody%20shadows%2C%20no%20text%2C%20no%20logos&width=600&height=400&seq=ffn-goal-muscle-v1&orientation=landscape',
    },
    {
      icon: 'ri-flashlight-fill',
      emoji: '',
      title: t('goals.energy'),
      desc: t('goals.energyDesc'),
      color: 'accent' as const,
      image: 'https://readdy.ai/api/search-image?query=Dynamic%20athlete%20sprinting%20with%20explosive%20power%20and%20energy%2C%20motion%20blur%20effect%2C%20electric%20blue%20accent%20lighting%20on%20dark%20background%2C%20high%20intensity%20sports%20moment%2C%20premium%20dark%20aesthetic%2C%20editorial%20sports%20photography%20style%2C%20no%20text%2C%20no%20logos&width=600&height=400&seq=ffn-goal-energy-v1&orientation=landscape',
    },
    {
      icon: 'ri-heart-pulse-line',
      emoji: '',
      title: t('goals.recovery'),
      desc: t('goals.recoveryDesc'),
      color: 'primary' as const,
      image: 'https://readdy.ai/api/search-image?query=Athlete%20in%20recovery%20pose%20after%20intense%20workout%2C%20stretching%20on%20gym%20floor%2C%20warm%20amber%20lighting%20on%20dark%20background%2C%20peaceful%20yet%20powerful%20atmosphere%2C%20premium%20dark%20aesthetic%2C%20contemplative%20fitness%20photography%20with%20soft%20shadows%2C%20no%20text%2C%20no%20logos&width=600&height=400&seq=ffn-goal-recovery-v1&orientation=landscape',
    },
    {
      icon: 'ri-run-line',
      emoji: '',
      title: t('goals.endurance'),
      desc: t('goals.enduranceDesc'),
      color: 'accent' as const,
      image: 'https://readdy.ai/api/search-image?query=Endurance%20athlete%20running%20long%20distance%20at%20dawn%2C%20silhouette%20against%20dramatic%20sky%2C%20determination%20and%20perseverance%2C%20dark%20moody%20atmosphere%20with%20electric%20blue%20and%20warm%20amber%20split%20lighting%2C%20cinematic%20sports%20photography%2C%20no%20text%2C%20no%20logos&width=600&height=400&seq=ffn-goal-endurance-v1&orientation=landscape',
    },
  ];

  return (
    <section className="relative py-24 md:py-36 bg-background-50 overflow-hidden">
      {/* Background texture dots */}
      <div className="absolute inset-0 opacity-[0.015]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: 'radial-gradient(circle, oklch(var(--foreground-100)) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
        />
      </div>

      <div className="relative z-10 w-full px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary-500/20 bg-primary-500/5 text-primary-400 text-xs font-semibold tracking-wider uppercase mb-4">
              <i className="ri-crosshair-2-line" />
              {t('goals.title')}
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground-100 tracking-tight max-w-2xl mx-auto">
              Train for your goal. We've got the fuel.
            </h2>
          </div>

          {/* Alternating timeline layout */}
          <div className="relative">
            {/* Center line (desktop only) */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary-500/20 to-transparent" />

            <div className="space-y-8 md:space-y-12">
              {goals.map((goal, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <Link
                    key={idx}
                    to="/objetivos"
                    className={`group relative flex flex-col lg:flex-row items-center gap-6 md:gap-10 ${
                      isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    }`}
                  >
                    {/* Timeline dot */}
                    <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-primary-500/40 bg-background-50 z-10 group-hover:border-primary-500 group-hover:scale-150 transition-all duration-300" />

                    {/* Image card */}
                    <div className={`w-full lg:w-[45%] ${isLeft ? 'lg:pr-12' : 'lg:pl-12'}`}>
                      <div className="relative rounded-2xl overflow-hidden border border-background-200/30 group-hover:border-primary-500/20 transition-all duration-500">
                        <img
                          src={goal.image}
                          alt={goal.title}
                          className="w-full aspect-[3/2] object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                        <div className={`absolute bottom-4 left-4 w-10 h-10 flex items-center justify-center rounded-xl ${
                          goal.color === 'primary'
                            ? 'bg-primary-500/20 text-primary-400'
                            : 'bg-accent-500/20 text-accent-400'
                        }`}>
                          <i className={`${goal.icon} text-lg`} />
                        </div>
                      </div>
                    </div>

                    {/* Content card */}
                    <div className={`w-full lg:w-[45%] ${isLeft ? 'lg:pl-12 lg:text-left' : 'lg:pr-12 lg:text-right'} text-center`}>
                      <span className={`text-xs font-bold tracking-widest uppercase mb-2 block ${
                        goal.color === 'primary' ? 'text-primary-500' : 'text-accent-500'
                      }`}>
                        {`0${idx + 1}`}
                      </span>
                      <h3 className="font-heading font-bold text-2xl md:text-3xl text-foreground-100 mb-3">
                        {goal.title}
                      </h3>
                      <p className="text-sm md:text-base text-foreground-500 leading-relaxed max-w-md mx-auto lg:mx-0">
                        {goal.desc}
                      </p>
                      <div className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${
                        goal.color === 'primary' ? 'text-primary-400' : 'text-accent-400'
                      } opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                        <span>{t('common.readMore')}</span>
                        <i className={isLeft ? 'ri-arrow-right-line' : 'ri-arrow-left-line'} />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}