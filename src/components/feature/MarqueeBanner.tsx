interface MarqueeBannerProps {
  text: string;
  speed?: 'slow' | 'normal' | 'fast';
  className?: string;
}

export default function MarqueeBanner({
  text,
  speed = 'normal',
  className = '',
}: MarqueeBannerProps) {
  const speedClass =
    speed === 'slow' ? 'animate-marquee-slow' : speed === 'fast' ? 'animate-marquee-fast' : 'animate-marquee';

  return (
    <div
      className={`relative w-full overflow-hidden py-4 md:py-5 bg-background-100 border-y border-background-200/30 ${className}`}
      aria-hidden="true"
    >
      <div className="flex whitespace-nowrap">
        <div className={`flex gap-8 ${speedClass}`}>
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl text-foreground-200/20 tracking-widest uppercase select-none"
            >
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}