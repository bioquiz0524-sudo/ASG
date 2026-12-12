import { useState } from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
}

export function BrandLogo({ variant = 'light' }: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);
  const isDark = variant === 'dark';

  if (imgError) {
    return (
      <span
        className={`text-base font-bold tracking-tight whitespace-nowrap ${
          isDark ? 'text-white' : 'text-[#14171A]'
        }`}
      >
        Astana Service Group
      </span>
    );
  }

  if (isDark) {
    return (
      <span className="inline-flex items-center bg-white px-3 py-2 rounded-[6px] select-none">
        <img
          src="/src/assets/images/webp/logo-asg.webp"
          alt="Astana Service Group"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-12 w-auto object-contain block"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center select-none">
      <img
        src="/src/assets/images/webp/logo-asg.webp"
        alt="Astana Service Group"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-11 sm:h-12 w-auto object-contain block"
      />
    </span>
  );
}
