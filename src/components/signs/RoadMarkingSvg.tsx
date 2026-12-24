import React from 'react';
import { RoadMarkingId } from '../../data/roadMarkings';

interface RoadMarkingSvgProps {
  id: RoadMarkingId;
}

export const RoadMarkingSvg: React.FC<RoadMarkingSvgProps> = ({ id }) => {
  const renderMark = () => {
    switch (id) {
      case 'broken-white':
        return (
          <g>
            <line
              x1="50"
              y1="8"
              x2="50"
              y2="92"
              stroke="#F8FAFC"
              strokeWidth="6"
              strokeDasharray="15 11"
            />
            <path
              d="M32 62 C36 46 58 46 66 30"
              stroke="#34D399"
              strokeWidth="3"
              strokeDasharray="4 3"
              fill="none"
            />
            <polygon points="68,24 61,30 69,34" fill="#34D399" />
          </g>
        );
      case 'solid-white':
        return (
          <g>
            <line x1="50" y1="8" x2="50" y2="92" stroke="#F8FAFC" strokeWidth="7" />
            <circle cx="32" cy="50" r="10" fill="#7F1D1D" stroke="#F87171" strokeWidth="2" />
            <line x1="27" y1="45" x2="37" y2="55" stroke="#FCA5A5" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="37" y1="45" x2="27" y2="55" stroke="#FCA5A5" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );
      case 'double-yellow':
        return (
          <g>
            <line x1="44" y1="8" x2="44" y2="92" stroke="#FBBF24" strokeWidth="5.5" />
            <line x1="56" y1="8" x2="56" y2="92" stroke="#FBBF24" strokeWidth="5.5" />
          </g>
        );
      case 'yellow-box':
        return (
          <g stroke="#FBBF24" strokeWidth="3">
            <rect x="16" y="16" width="68" height="68" fill="#FBBF24" fillOpacity="0.12" strokeWidth="4" />
            <line x1="16" y1="50" x2="50" y2="16" />
            <line x1="16" y1="84" x2="84" y2="16" />
            <line x1="50" y1="84" x2="84" y2="50" />
            <line x1="50" y1="16" x2="84" y2="50" />
            <line x1="16" y1="16" x2="84" y2="84" />
            <line x1="16" y1="50" x2="50" y2="84" />
          </g>
        );
      case 'stop-zebra':
        return (
          <g fill="#F8FAFC">
            <rect x="12" y="24" width="76" height="8" rx="1" />
            <rect x="16" y="42" width="10" height="36" rx="1" />
            <rect x="34" y="42" width="10" height="36" rx="1" />
            <rect x="54" y="42" width="10" height="36" rx="1" />
            <rect x="72" y="42" width="10" height="36" rx="1" />
          </g>
        );
      case 'give-way-triangles':
        return (
          <g>
            <line x1="12" y1="26" x2="88" y2="26" stroke="#F8FAFC" strokeWidth="4" strokeDasharray="8 6" />
            <polygon points="22,42 44,42 33,68" fill="#F8FAFC" />
            <polygon points="56,42 78,42 67,68" fill="#F8FAFC" />
          </g>
        );
      case 'rumble-strips':
        return (
          <g fill="#FBBF24">
            {[20, 32, 44, 56, 68, 80].map((y, idx) => (
              <rect key={idx} x="14" y={y - 3} width="72" height="5" rx="1.5" />
            ))}
          </g>
        );
      case 'cats-eyes':
        return (
          <g>
            {/* Left edge red studs */}
            <line x1="18" y1="8" x2="18" y2="92" stroke="#94A3B8" strokeWidth="2" />
            {[24, 50, 76].map((y) => (
              <circle key={`r-${y}`} cx="18" cy={y} r="5" fill="#EF4444" stroke="#FEE2E2" strokeWidth="1.2" />
            ))}
            {/* Center lane white studs */}
            <line x1="50" y1="8" x2="50" y2="92" stroke="#F8FAFC" strokeWidth="2" strokeDasharray="10 8" />
            {[24, 50, 76].map((y) => (
              <circle key={`w-${y}`} cx="50" cy={y} r="5" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.2" />
            ))}
            {/* Right divider amber studs */}
            <line x1="82" y1="8" x2="82" y2="92" stroke="#FBBF24" strokeWidth="3" />
            {[24, 50, 76].map((y) => (
              <circle key={`a-${y}`} cx="82" cy={y} r="5" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.2" />
            ))}
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 100 100"
      className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-xl bg-[#1E293B] border border-stone-700"
      aria-hidden="true"
    >
      {renderMark()}
    </svg>
  );
};
