import React from 'react';

interface LogoProps {
  size?: number;
  showText?: boolean;
  textColor?: string;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ 
  size = 36, 
  showText = true, 
  textColor = 'text-[#af101a]',
  className = '' 
}) => {
  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Rooster Mascot SVG reproducing the Kai Num Chok Chicken Company icon */}
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 120 120" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-200 hover:scale-105"
      >
        {/* Comb / Rooster crest (Red) */}
        <path 
          d="M 52 26 C 48 18 56 12 64 15 C 72 10 82 14 84 22 C 90 20 96 26 94 34 C 88 40 76 40 70 38" 
          fill="#af101a" 
        />
        {/* Rooster Head Outer Contour (Red curve) */}
        <path 
          d="M 45 42 C 40 45 36 53 36 64 C 36 84 52 98 72 98 C 82 98 90 94 96 88" 
          stroke="#af101a" 
          strokeWidth="7" 
          strokeLinecap="round" 
        />
        {/* Head Inner Arc */}
        <path 
          d="M 72 34 C 54 34 42 46 42 64" 
          stroke="#af101a" 
          strokeWidth="7" 
          strokeLinecap="round" 
        />
        {/* Eye */}
        <circle cx="66" cy="46" r="4.5" fill="#af101a" />

        {/* Beak & Golden Cheek (Warm Yellow #fec330) */}
        <path 
          d="M 68 52 C 78 44 88 42 98 48 C 92 56 82 62 76 68 C 68 76 60 84 62 98 C 76 96 86 86 92 76 C 96 66 98 56 98 48" 
          fill="#fec330" 
        />

        {/* Wattle (Rooster red chin) */}
        <path 
          d="M 74 58 C 82 58 88 64 88 74 C 88 84 80 88 74 84 C 68 80 68 66 74 58 Z" 
          fill="#af101a" 
        />
      </svg>

      {showText && (
        <div className="flex flex-col">
          <span className={`font-display font-bold text-xl md:text-2xl leading-none tracking-tight ${textColor}`}>
            ไก่นำโชค
          </span>
          <span className="text-[10px] md:text-[11px] font-medium tracking-wide text-[#795900] opacity-80 uppercase">
            Kai Num Chok
          </span>
        </div>
      )}
    </div>
  );
};
