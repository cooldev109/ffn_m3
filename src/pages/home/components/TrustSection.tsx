import { useTranslation } from 'react-i18next';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useState, useEffect, useRef } from 'react';

interface StatCounterProps {
  target: number;
  suffix?: string;
  label: string;
}

function StatCounter({ target, suffix = '', label }: StatCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 1800;
          const start = performance.now();

          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-heading font-bold text-4xl md:text-5xl text-foreground-50 tracking-tight mb-2">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-xs md:text-sm text-foreground-500 font-medium tracking-wide uppercase">
        {label}
      </div>
    </div>
  );
}

export default function TrustSection() {
  const { t } = useTranslation();
  const sectionRef = useScrollReveal();

  const certifications = [
    {
      badgeImage: 'https://readdy.ai/api/search-image?query=Professional%20certification%20badge%20emblem%20for%20Informed%20Sport%20supplement%20testing%20program%2C%20circular%20metallic%20gold%20and%20silver%20stamp%20design%20with%20shield%20icon%20and%20checkmark%2C%20official%20pharmaceutical%20grade%20certification%20mark%2C%20embossed%203D%20metal%20badge%20appearance%2C%20dark%20background%20with%20subtle%20radial%20gradient%2C%20premium%20quality%20seal%20design%2C%20clean%20minimal%20professional%20aesthetic&width=200&height=200&seq=cert-badge-informed-sport&orientation=squarish',
      title: 'Informed Sport',
      desc: 'Every batch tested for prohibited substances under the Informed Sport programme — the gold standard in sports nutrition safety.',
      highlight: 'Gold Standard',
    },
    {
      badgeImage: 'https://readdy.ai/api/search-image?query=Professional%20certification%20badge%20for%20ISO%2017025%20accredited%20laboratory%20testing%2C%20circular%20metallic%20silver%20and%20blue-grey%20stamp%20design%20with%20microscope%20and%20laboratory%20beaker%20iconography%2C%20official%20accredited%20lab%20certification%20mark%2C%20embossed%203D%20metal%20badge%20appearance%2C%20dark%20background%20with%20subtle%20radial%20gradient%2C%20premium%20quality%20seal%2C%20clean%20minimal%20professional%20aesthetic&width=200&height=200&seq=cert-badge-iso-lab&orientation=squarish',
      title: 'Third-Party Lab Tested',
      desc: 'Independent ISO 17025 accredited labs verify purity and potency of every ingredient before it reaches your shaker.',
      highlight: 'ISO 17025',
    },
    {
      badgeImage: 'https://readdy.ai/api/search-image?query=Professional%20certification%20badge%20for%20European%20Union%20manufacturing%20standards%2C%20circular%20metallic%20gold%20stamp%20design%20with%20EU%20stars%20circle%20motif%20and%20factory%20silhouette%2C%20official%20European%20quality%20manufacturing%20certification%20mark%2C%20embossed%203D%20metal%20badge%20appearance%2C%20dark%20background%20with%20subtle%20radial%20gradient%2C%20premium%20quality%20seal%20for%20food%20safety%2C%20clean%20minimal%20professional%20aesthetic&width=200&height=200&seq=cert-badge-eu-manufacturing&orientation=squarish',
      title: 'Manufactured in Europe',
      desc: 'All products are produced in EU-based facilities operating under strict EFSA and European Commission regulations.',
      highlight: 'EU Standards',
    },
    {
      badgeImage: 'https://readdy.ai/api/search-image?query=Professional%20certification%20badge%20for%20GMP%20Good%20Manufacturing%20Practice%2C%20circular%20metallic%20silver%20and%20green-grey%20stamp%20design%20with%20gear%20and%20checkmark%20iconography%2C%20official%20pharmaceutical%20GMP%20certified%20facility%20mark%2C%20embossed%203D%20metal%20badge%20appearance%2C%20dark%20background%20with%20subtle%20radial%20gradient%2C%20premium%20quality%20assurance%20seal%2C%20clean%20minimal%20professional%20aesthetic&width=200&height=200&seq=cert-badge-gmp&orientation=squarish',
      title: 'GMP Certified',
      desc: 'Good Manufacturing Practice certified facilities ensure consistent quality, traceability, and safety across every production run.',
      highlight: 'Full Traceability',
    },
    {
      badgeImage: 'https://readdy.ai/api/search-image?query=Professional%20certification%20badge%20for%20clean%20formula%20zero%20compromise%20supplement%20promise%2C%20circular%20metallic%20gold%20and%20white%20stamp%20design%20with%20leaf%20and%20purity%20droplet%20iconography%2C%20official%20clean%20label%20certification%20mark%2C%20embossed%203D%20metal%20badge%20appearance%2C%20dark%20background%20with%20subtle%20radial%20gradient%2C%20premium%20purity%20seal%2C%20clean%20minimal%20professional%20aesthetic&width=200&height=200&seq=cert-badge-clean-formula&orientation=squarish',
      title: 'Clean Formula Promise',
      desc: 'Zero artificial fillers, zero banned substances, zero compromises. Just scientifically dosed active ingredients that work.',
      highlight: 'Zero Compromise',
    },
    {
      badgeImage: 'https://readdy.ai/api/search-image?query=Professional%20certification%20badge%20for%20dual%20stage%20quality%20control%20verification%2C%20circular%20metallic%20silver%20and%20gold%20stamp%20design%20with%20two%20overlapping%20checkmark%20shields%20iconography%2C%20official%20quality%20control%20certification%20mark%2C%20embossed%203D%20metal%20badge%20appearance%2C%20dark%20background%20with%20subtle%20radial%20gradient%2C%20premium%20verification%20seal%2C%20clean%20minimal%20professional%20aesthetic&width=200&height=200&seq=cert-badge-dual-qc&orientation=squarish',
      title: 'Dual Quality Control',
      desc: 'Raw materials and finished products each undergo independent quality checks — two verification gates, one standard: perfection.',
      highlight: '2-Stage QC',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28 bg-background-100 overflow-hidden"
    >
      {/* Subtle geometric dot grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, oklch(var(--foreground-100)) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/25 to-transparent" />

      {/* Decorative corner glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/[0.02] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-500/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-14 md:mb-20">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary-500/15 bg-primary-500/[0.04] text-primary-400 text-xs font-semibold tracking-[0.15em] uppercase mb-5">
              <i className="ri-verified-badge-line text-sm" />
              Quality Assurance
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-5xl text-foreground-50 tracking-tight max-w-2xl">
              Built on standards
              <span className="text-foreground-300 font-light"> that most brands </span>
              <span className="text-gradient-primary">can only talk about</span>
            </h2>
          </div>

          {/* Stats Counter Bar */}
          <div className="grid grid-cols-3 gap-8 md:gap-12 mb-16 md:mb-24 py-10 px-6 md:px-12 rounded-2xl bg-background-50 border border-foreground-300/[0.06]">
            <StatCounter target={2000} suffix="+" label="Batches Tested" />
            <StatCounter target={18} label="Countries" />
            <StatCounter target={6} label="Certifications" />
          </div>

          {/* Split Layout: Image + Certifications Grid */}
          <div className="flex flex-col lg:flex-row gap-8 md:gap-10">
            {/* Left — Editorial Image */}
            <div className="lg:w-[38%] flex-shrink-0">
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4] lg:aspect-auto lg:h-full lg:min-h-[600px] group">
                <img
                  src="https://readdy.ai/api/search-image?query=Premium%20pharmaceutical%20laboratory%20with%20stainless%20steel%20equipment%2C%20amber%20glass%20bottles%20on%20illuminated%20production%20line%2C%20clean%20white%20lab%20coat%20silhouette%20in%20background%2C%20dramatic%20dark%20moody%20lighting%20with%20warm%20amber%20and%20subtle%20orange%20accent%20glows%2C%20editorial%20quality%2C%20pharmaceutical%20grade%20cleanliness%2C%20shallow%20depth%20of%20field%2C%20cinematic%20composition%2C%20professional%20product%20photography%20aesthetic&width=800&height=1100&seq=trust-lab-2026-x2&orientation=portrait"
                  alt="FFN Quality Control Laboratory"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Dark gradient overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-background-50 via-background-50/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-background-50/30 to-transparent" />

                {/* Floating badge overlay */}
                <div className="absolute bottom-6 left-6 right-6 bg-background-50/80 backdrop-blur-md rounded-xl border border-foreground-300/[0.08] p-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary-500/10 text-primary-400">
                      <i className="ri-building-line text-lg" />
                    </div>
                    <div>
                      <div className="text-xs text-foreground-500 font-medium tracking-wide uppercase">EU Facility</div>
                      <div className="text-sm text-foreground-200 font-semibold">ISO 22000 Certified</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right — Certification Grid */}
            <div className="lg:w-[62%]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                {certifications.map((cert, idx) => (
                  <div
                    key={idx}
                    className="group relative p-5 md:p-6 rounded-xl bg-background-50 border border-foreground-300/[0.04] hover:border-primary-500/20 transition-all duration-500 cursor-default"
                  >
                    {/* Subtle glow on hover */}
                    <div className="absolute inset-0 rounded-xl bg-primary-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    <div className="relative flex gap-4">
                      {/* Certification Badge — professional stamp style */}
                      <div className="flex-shrink-0 relative">
                        {/* Outer ring glow */}
                        <div className="absolute inset-0 rounded-full bg-primary-500/[0.06] scale-110 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                        {/* Badge image container */}
                        <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-foreground-300/[0.08] transition-all duration-500 group-hover:border-primary-500/25 group-hover:scale-105">
                          <img
                            src={cert.badgeImage}
                            alt={`${cert.title} certification badge`}
                            className="w-full h-full object-cover"
                          />
                          {/* Inner gloss overlay */}
                          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/[0.06] via-transparent to-transparent pointer-events-none" />
                        </div>
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1.5">
                          <h3 className="font-heading font-semibold text-sm md:text-base text-foreground-100 transition-colors duration-300 group-hover:text-foreground-50">
                            {cert.title}
                          </h3>
                        </div>
                        <p className="text-xs md:text-sm text-foreground-600 leading-relaxed mb-2.5 line-clamp-2">
                          {cert.desc}
                        </p>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary-500 tracking-wider uppercase">
                          <span className="w-1 h-1 rounded-full bg-primary-500" />
                          {cert.highlight}
                        </span>
                      </div>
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