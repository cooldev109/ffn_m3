import { useTranslation } from 'react-i18next';

export default function WhyFFNSection() {
  const { t } = useTranslation();

  const reasons = [
    {
      icon: 'ri-shield-check-line',
      number: '01',
      title: t('why.quality'),
      desc: t('why.qualityDesc'),
    },
    {
      icon: 'ri-map-pin-line',
      number: '02',
      title: t('why.eu'),
      desc: t('why.euDesc'),
    },
    {
      icon: 'ri-bar-chart-grouped-line',
      number: '03',
      title: t('why.results'),
      desc: t('why.resultsDesc'),
    },
  ];

  return (
    <section className="relative py-24 md:py-36 bg-background-50 overflow-hidden">
      {/* Gradient orbs */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-primary-500/4 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-accent-500/4 rounded-full blur-3xl" />

      <div className="relative z-10 w-full px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Split layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left — large visual */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden border border-background-200/30">
                <img
                  src="https://readdy.ai/api/search-image?query=Premium%20sports%20nutrition%20laboratory%20and%20manufacturing%20facility%20scene%20with%20dark%20background%2C%20molecular%20structures%20floating%20in%20space%2C%20glass%20beakers%20with%20orange%20liquid%20on%20sleek%20black%20surface%2C%20scientific%20instruments%2C%20soft%20dramatic%20lighting%2C%20luxurious%20yet%20scientific%20aesthetic%2C%20clean%20minimal%20composition%2C%20rich%20dark%20tones%20with%20amber%20highlights%2C%20editorial%20photography%2C%20no%20text%2C%20no%20logos&width=700&height=800&seq=ffn-why-section-lab-v2&orientation=portrait"
                  alt="FFN premium quality laboratory and manufacturing"
                  className="w-full aspect-[4/5] object-cover object-top"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>

              {/* Floating stat card */}
              <div className="absolute -bottom-6 -right-6 bg-background-100 border border-background-200/40 rounded-2xl p-5 shadow-lg backdrop-blur-sm hidden lg:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-primary-500/10 text-primary-400">
                    <i className="ri-flask-line text-xl" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-2xl text-foreground-100">100%</div>
                    <div className="text-xs text-foreground-500">Lab tested</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right — content */}
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary-500/20 bg-primary-500/5 text-primary-400 text-xs font-semibold tracking-wider uppercase mb-6">
                <i className="ri-question-answer-line" />
                {t('why.title')}
              </span>
              <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground-100 tracking-tight mb-6">
                Why athletes choose FFN
              </h2>
              <p className="text-base text-foreground-500 leading-relaxed mb-10 max-w-lg">
                We don't cut corners. Every product is formulated with premium ingredients, manufactured in European GMP-certified facilities, and tested to ensure you get exactly what's on the label.
              </p>

              <div className="space-y-6">
                {reasons.map((reason, idx) => (
                  <div
                    key={idx}
                    className="group flex gap-5 items-start p-4 -mx-4 rounded-xl hover:bg-background-100 transition-colors duration-300"
                  >
                    <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-xl bg-background-100 text-foreground-400 group-hover:bg-primary-500/10 group-hover:text-primary-400 transition-all duration-300">
                      <i className={`${reason.icon} text-xl`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-xs font-bold text-foreground-600 tracking-wider">
                          {reason.number}
                        </span>
                        <h3 className="font-heading font-bold text-lg text-foreground-200 group-hover:text-foreground-100 transition-colors">
                          {reason.title}
                        </h3>
                      </div>
                      <p className="text-sm text-foreground-500 leading-relaxed">
                        {reason.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}