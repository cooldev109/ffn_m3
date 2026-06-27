interface SectionDividerProps {
  variant?: 'diagonal' | 'diagonal-reverse' | 'wave' | 'curve' | 'tilt';
  fromColor?: string;
  toColor?: string;
  className?: string;
}

export default function SectionDivider({
  variant = 'diagonal',
  fromColor = 'bg-background-50',
  toColor = 'bg-background-100',
  className = '',
}: SectionDividerProps) {
  if (variant === 'diagonal') {
    return (
      <div className={`relative h-16 md:h-24 overflow-hidden ${className}`}>
        <div className={`absolute inset-0 ${fromColor}`} />
        <div
          className={`absolute inset-0 ${toColor}`}
          style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%)' }}
        />
      </div>
    );
  }

  if (variant === 'diagonal-reverse') {
    return (
      <div className={`relative h-16 md:h-24 overflow-hidden ${className}`}>
        <div className={`absolute inset-0 ${fromColor}`} />
        <div
          className={`absolute inset-0 ${toColor}`}
          style={{ clipPath: 'polygon(0 0, 100% 100%, 0 100%)' }}
        />
      </div>
    );
  }

  if (variant === 'wave') {
    return (
      <div className={`relative h-16 md:h-24 overflow-hidden ${className}`}>
        <div className={`absolute inset-0 ${fromColor}`} />
        <svg
          className={`absolute bottom-0 w-full h-full ${toColor}`}
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,60 C240,20 480,100 720,60 C960,20 1200,100 1440,60 L1440,100 L0,100 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'curve') {
    return (
      <div className={`relative h-20 md:h-32 overflow-hidden ${className}`}>
        <div className={`absolute inset-0 ${fromColor}`} />
        <div
          className={`absolute inset-0 ${toColor}`}
          style={{ clipPath: 'ellipse(75% 100% at 50% 100%)' }}
        />
      </div>
    );
  }

  if (variant === 'tilt') {
    return (
      <div className={`relative h-20 md:h-32 overflow-hidden ${className}`}>
        <div className={`absolute inset-0 ${fromColor}`} />
        <div
          className={`absolute inset-0 ${toColor}`}
          style={{ clipPath: 'polygon(0 40%, 100% 0, 100% 100%, 0 100%)' }}
        />
      </div>
    );
  }

  return null;
}