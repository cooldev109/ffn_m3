import { useTranslation } from 'react-i18next';

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="pt-24 md:pt-28 pb-20 md:pb-28">
      <div className="w-full px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 md:mb-16">
            <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground-100 tracking-tight mb-3">
              {t('about.title')}
            </h1>
          </div>

          <div className="space-y-12 md:space-y-16">
            <section>
              <h2 className="font-heading font-bold text-xl md:text-2xl text-foreground-100 mb-4">
                {t('about.story')}
              </h2>
              <p className="text-foreground-500 leading-relaxed">
                A FFN nasceu da paixão por desporto e da convicção de que a nutrição desportiva pode ser melhor. 
                Fundada por atletas, para atletas, a FFN combina ciência de ponta com ingredientes premium para 
                criar suplementos que realmente funcionam. Cada produto é desenvolvido em parceria com nutricionistas 
                desportivos e testado em laboratório para garantir pureza e eficácia.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-bold text-xl md:text-2xl text-foreground-100 mb-4">
                {t('about.mission')}
              </h2>
              <p className="text-foreground-500 leading-relaxed">
                A nossa missão é fornecer suplementos desportivos de elite, acessíveis a todos os atletas — 
                desde o principiante até ao profissional. Acreditamos que a qualidade não deve ser um privilégio, 
                mas um padrão. Todos os nossos produtos são fabricados na União Europeia, em instalações certificadas 
                GMP e HACCP.
              </p>
            </section>

            <section>
              <h2 className="font-heading font-bold text-xl md:text-2xl text-foreground-100 mb-6">
                {t('about.values')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  { icon: 'ri-shield-check-line', title: 'Qualidade', desc: 'Ingredientes premium, testados em laboratório.' },
                  { icon: 'ri-earth-line', title: 'Transparência', desc: 'Fórmulas claras, sem enchimentos ocultos.' },
                  { icon: 'ri-heart-line', title: 'Paixão', desc: 'Desenvolvido por atletas, para atletas.' },
                  { icon: 'ri-recycle-line', title: 'Sustentabilidade', desc: 'Embalagens eco-friendly sempre que possível.' },
                ].map((v, i) => (
                  <div
                    key={i}
                    className="group flex items-start gap-5 p-5 md:p-6 rounded-xl bg-background-100 border border-background-200/40 hover:border-primary-500/30 hover:bg-background-50 transition-all duration-300 cursor-default"
                  >
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-primary-500/15 to-accent-500/10 text-primary-500 shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <i className={`${v.icon} text-xl`} />
                    </div>
                    <div className="pt-0.5">
                      <h3 className="font-heading font-semibold text-base text-foreground-100 mb-1.5 group-hover:text-primary-600 transition-colors duration-300">
                        {v.title}
                      </h3>
                      <p className="text-sm text-foreground-500 leading-relaxed">
                        {v.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}