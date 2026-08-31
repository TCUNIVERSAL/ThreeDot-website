import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function RotatingStamp({
  text = '• AUTONOMOUS AI • CUSTOM SOFTWARE • ENTERPRISE ERP • CLOUD SYSTEMS',
  onClick,
  className = '',
}) {
  return (
    <div
      onClick={onClick}
      className={`relative w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 flex items-center justify-center cursor-pointer group select-none ${className}`}
      role="button"
      aria-label="Interactive studio stamp"
    >
      {/* Rotating SVG Text Ring */}
      <div className="absolute inset-0 w-full h-full animate-spin-slow pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 200 200">
          <defs>
            <path
              id="stampTextPath"
              fill="none"
              stroke="none"
              d="M 20, 100 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
            />
          </defs>
          <text className="text-[10.5px] font-mono font-bold uppercase tracking-[0.22em] fill-[#111315] dark:fill-[#f6f3ed] transition-colors duration-300">
            <textPath href="#stampTextPath" startOffset="0%">
              {text}
            </textPath>
          </text>
        </svg>
      </div>

      {/* Center Interactive Core Button */}
      <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-[#111315] dark:bg-white text-white dark:text-[#111315] rounded-full flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-[#b88628] dark:group-hover:bg-[#b88628] dark:group-hover:text-white">
        <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 transform -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
      </div>
    </div>
  );
}
