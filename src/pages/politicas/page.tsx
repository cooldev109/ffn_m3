import { useTranslation } from 'react-i18next';

export default function Policies() {
  const { t } = useTranslation();

  return (
    <div className="pt-24 md:pt-28 pb-20 md:pb-28">
      <div className="w-full px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 md:mb-16">
            <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground-100 tracking-tight mb-3">
              {t('policies.title')}
            </h1>
          </div>

          <div className="space-y-12 md:space-y-16">
            <section>
              <h2 className="font-heading font-bold text-xl md:text-2xl text-foreground-100 mb-4">
                {t('policies.shipping')}
              </h2>
              <div className="space-y-3 text-foreground-500 leading-relaxed">
                <p>Enviamos para Portugal, Alemanha e toda a União Europeia. Os prazos de entrega são os seguintes:</p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Portugal continental: 2-3 dias úteis</li>
                  <li>Açores e Madeira: 5-7 dias úteis</li>
                  <li>Alemanha: 3-5 dias úteis</li>
                  <li>Resto da UE: 5-10 dias úteis</li>
                </ul>
                <p>Envio gratuito para encomendas superiores a €50 em Portugal e €75 na UE.</p>
              </div>
            </section>

            <section>
              <h2 className="font-heading font-bold text-xl md:text-2xl text-foreground-100 mb-4">
                {t('policies.returns')}
              </h2>
              <div className="space-y-3 text-foreground-500 leading-relaxed">
                <p>Se não estiveres satisfeito, podes devolver o produto até 14 dias após a receção. As condições são:</p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>O produto deve estar selado e na embalagem original</li>
                  <li>Produtos alimentares abertos não são elegíveis para devolução por razões de segurança</li>
                  <li>Produtos com defeito podem ser devolvidos em qualquer altura</li>
                  <li>O reembolso é processado em 5-7 dias úteis após receção da devolução</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-heading font-bold text-xl md:text-2xl text-foreground-100 mb-4">
                {t('policies.privacy')}
              </h2>
              <div className="space-y-3 text-foreground-500 leading-relaxed">
                <p>A FFN respeita a tua privacidade. Os teus dados pessoais são processados de acordo com o RGPD (Regulamento Geral de Proteção de Dados).</p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Os teus dados são utilizados apenas para processar encomendas e comunicar contigo</li>
                  <li>Nunca vendemos os teus dados a terceiros</li>
                  <li>Podes pedir a eliminação dos teus dados a qualquer momento</li>
                  <li>Utilizamos encriptação SSL para proteger todas as transações</li>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}