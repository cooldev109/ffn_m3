import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function Packs() {
  const { t } = useTranslation();

  const packs = [
    {
      name: 'FFN Starter Pack',
      desc: 'Whey Protein + Creatine + Shaker',
      price: 89.99,
      promo: 79.99,
      image: 'https://storage.readdy-site.link/project_files/4b8334a3-e9f6-4e59-97d4-b3ed80f83808/e03a489c-2f38-4fbc-ab89-4218051c4428_compressed_product-whey.webp',
      products: ['Whey Protein', 'Creatine Monohydrate', 'Shaker Bottle'],
    },
    {
      name: 'FFN Energy Pack',
      desc: 'Pre-Workout + Electrolytes + EAA',
      price: 99.99,
      promo: 89.99,
      image: 'https://storage.readdy-site.link/project_files/4b8334a3-e9f6-4e59-97d4-b3ed80f83808/ff7ec751-843b-42ee-b555-7c509fe71bf9_compressed_pre-workout-orange-mango-500.webp',
      products: ['Pre-Workout', 'Electrolytes', 'EAA Amino'],
    },
    {
      name: 'FFN Recovery Pack',
      desc: 'EAA + Hydration+ + Electrolytes',
      price: 94.99,
      promo: 84.99,
      image: 'https://storage.readdy-site.link/project_files/4b8334a3-e9f6-4e59-97d4-b3ed80f83808/101256d3-75d0-49f9-bc36-a5b64b37e05c_compressed_eaa-tropical-citrus-450.webp',
      products: ['EAA Amino', 'Hydration+', 'Electrolytes'],
    },
    {
      name: 'FFN Complete Stack',
      desc: 'Whey + Creatine + Pre-Workout + EAA',
      price: 149.99,
      promo: 129.99,
      image: 'https://storage.readdy-site.link/project_files/4b8334a3-e9f6-4e59-97d4-b3ed80f83808/f14c4619-2cc0-4bc3-927c-a57e5aa66a2c_compressed_creatine-monohydrate-1000.webp',
      products: ['Whey Protein', 'Creatine', 'Pre-Workout', 'EAA Amino'],
    },
    {
      name: 'FFN Essentials Pack',
      desc: 'Whey + Electrolytes + Shaker',
      price: 79.99,
      promo: 69.99,
      image: 'https://storage.readdy-site.link/project_files/4b8334a3-e9f6-4e59-97d4-b3ed80f83808/4095776a-58dc-4d9c-afdb-1ba31e9d3e80_compressed_electrolytes-citrus-orange-400.webp',
      products: ['Whey Protein', 'Electrolytes', 'Shaker Bottle'],
    },
    {
      name: 'FFN Gear Pack',
      desc: 'Shaker + Performance Tee',
      price: 34.99,
      promo: 29.99,
      image: 'https://storage.readdy-site.link/project_files/4b8334a3-e9f6-4e59-97d4-b3ed80f83808/fa41cb9d-5238-44ed-bcfb-c42fb326facd_compressed_ffn-shaker-bottle-700.webp',
      products: ['Shaker Bottle', 'Performance Tee'],
    },
  ];

  return (
    <div className="pt-24 md:pt-28 pb-20 md:pb-28 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
          <div className="mb-10 md:mb-14">
            <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground-100 tracking-tight mb-3">
              {t('packsPage.title')}
            </h1>
            <p className="text-foreground-500 text-base md:text-lg">
              {t('packsPage.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {packs.map((pack, idx) => (
              <div
                key={idx}
                className="group rounded-2xl bg-background-100 border border-background-200/30 hover:border-primary-500/30 transition-all duration-300 overflow-hidden"
              >
                <div className="relative aspect-[4/3] bg-background-50 overflow-hidden">
                  <img
                    src={pack.image}
                    alt={pack.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-primary-500 text-[10px] font-bold text-background-50 uppercase tracking-wider">
                    Pack
                  </div>
                </div>
                <div className="p-5 md:p-6">
                  <h3 className="font-heading font-bold text-lg text-foreground-100 mb-1">
                    {pack.name}
                  </h3>
                  <p className="text-sm text-foreground-500 mb-3">{pack.desc}</p>
                  <ul className="space-y-1 mb-4">
                    {pack.products.map((prod, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-foreground-600">
                        <i className="ri-check-line text-primary-400" />
                        {prod}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading font-bold text-xl text-foreground-100">
                      {t('common.eur')}{pack.promo}
                    </span>
                    <span className="text-sm text-foreground-600 line-through">
                      {t('common.eur')}{pack.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
      </div>
    </div>
  );
}