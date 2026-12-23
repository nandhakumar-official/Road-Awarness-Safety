import React from 'react';
import { motion } from 'framer-motion';
import { IndicatorState, VehicleType } from '../../types/scenario';

interface VehicleSvgProps {
  type: VehicleType;
  x: number;
  y: number;
  angle: number;
  color?: string;
  indicator: IndicatorState;
  braking: boolean;
  headlight?: 'off' | 'low' | 'high';
  isHero?: boolean;
  label?: string;
}

const BlinkingLight: React.FC<{
  cx: number;
  cy: number;
  r?: number;
}> = ({ cx, cy, r = 3.6 }) => (
  <g>
    <motion.circle
      cx={cx}
      cy={cy}
      r={r * 2.1}
      fill="#F59E0B"
      animate={{ opacity: [0.55, 0.05, 0.55] }}
      transition={{ duration: 0.55, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.circle
      cx={cx}
      cy={cy}
      r={r}
      fill="#FBBF24"
      stroke="#FFFBEB"
      strokeWidth="0.8"
      animate={{ opacity: [1, 0.15, 1] }}
      transition={{ duration: 0.55, repeat: Infinity, ease: 'easeInOut' }}
    />
  </g>
);

export const VehicleSvg: React.FC<VehicleSvgProps> = ({
  type,
  x,
  y,
  angle,
  color,
  indicator,
  braking,
  headlight = 'off',
  isHero,
  label,
}) => {
  const showLeft = indicator === 'left' || indicator === 'hazard';
  const showRight = indicator === 'right' || indicator === 'hazard';

  const dimensions = (() => {
    switch (type) {
      case 'truck':
        return { w: 74, h: 30 };
      case 'bus':
        return { w: 82, h: 30 };
      case 'ambulance':
        return { w: 58, h: 27 };
      case 'auto':
        return { w: 38, h: 22 };
      case 'bike':
        return { w: 28, h: 12 };
      case 'pedestrian':
        return { w: 20, h: 28 };
      case 'suv':
        return { w: 54, h: 26 };
      case 'car':
      default:
        return { w: 48, h: 24 };
    }
  })();

  const hw = dimensions.w / 2;
  const hh = dimensions.h / 2;

  const renderHeadlightCone = () => {
    if (headlight === 'off') return null;
    const beamLen = headlight === 'high' ? 190 : 105;
    const spread = headlight === 'high' ? 54 : 32;
    const opacity = headlight === 'high' ? 0.34 : 0.22;
    return (
      <path
        d={`M ${hw} ${-hh + 4} L ${hw + beamLen} ${-spread} L ${hw + beamLen} ${spread} L ${hw} ${hh - 4} Z`}
        fill="#FEF08A"
        opacity={opacity}
      />
    );
  };

  const renderShape = () => {
    if (type === 'pedestrian') {
      return (
        <g>
          {/* Joining hands */}
          <line x1={0} y1={-4} x2={0} y2={6} stroke="#FCD34D" strokeWidth="2.6" strokeLinecap="round" />
          {/* Parent */}
          <ellipse cx={0} cy={-6} rx={6.5} ry={8} fill={color || '#0EA5E9'} stroke="#0F172A" strokeWidth="1.2" />
          <circle cx={1.5} cy={-6} r={4.4} fill="#1E293B" stroke="#FDE68A" strokeWidth="0.9" />
          {/* School child with bright backpack */}
          <rect x={-7.5} y={3} width={5.5} height={7} rx={1.5} fill="#DC2626" stroke="#7F1D1D" strokeWidth="0.8" />
          <ellipse cx={0} cy={6.5} rx={5} ry={6} fill="#F59E0B" stroke="#0F172A" strokeWidth="1.1" />
          <circle cx={1.5} cy={6.5} r={3.6} fill="#1E293B" stroke="#FDE68A" strokeWidth="0.9" />
        </g>
      );
    }

    if (type === 'ambulance') {
      return (
        <g>
          <rect x={-hw + 2} y={-hh + 3} width={dimensions.w} height={dimensions.h} rx={5} fill="rgba(0,0,0,0.32)" />
          <rect x={-hw} y={-hh} width={dimensions.w} height={dimensions.h} rx={5} fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.6" />
          {/* Red stripe & cross */}
          <rect x={-hw + 2} y={-3} width={dimensions.w - 22} height={6} fill="#DC2626" opacity="0.2" />
          <rect x={-12} y={-6} width={4} height={12} fill="#DC2626" />
          <rect x={-16} y={-2} width={12} height={4} fill="#DC2626" />
          {/* Windshield */}
          <path d={`M ${hw - 15} ${-hh + 3} L ${hw - 8} ${-hh + 5} L ${hw - 8} ${hh - 5} L ${hw - 15} ${hh - 3} Z`} fill="#0F172A" opacity="0.88" />
          {/* Flashing beacon */}
          <motion.circle
            cx={hw - 20}
            cy={0}
            r={4.5}
            fill="#EF4444"
            animate={{ fill: ['#EF4444', '#3B82F6', '#EF4444'] }}
            transition={{ duration: 0.45, repeat: Infinity }}
          />
          <rect x={hw - 2} y={-hh + 4} width={2.5} height={5} rx={1} fill="#FEF08A" />
          <rect x={hw - 2} y={hh - 9} width={2.5} height={5} rx={1} fill="#FEF08A" />
          <rect x={-hw} y={-hh + 3} width={2.5} height={5} rx={1} fill={braking ? '#FF1F1F' : '#991B1B'} />
          <rect x={-hw} y={hh - 8} width={2.5} height={5} rx={1} fill={braking ? '#FF1F1F' : '#991B1B'} />
        </g>
      );
    }

    if (type === 'truck') {
      const cabColor = color || '#EA580C';
      return (
        <g>
          <rect x={-hw + 2} y={-hh + 3} width={dimensions.w} height={dimensions.h} rx={5} fill="rgba(0,0,0,0.32)" />
          <rect x={-hw} y={-hh} width={50} height={dimensions.h} rx={3} fill="#E2E8F0" stroke="#475569" strokeWidth="1.4" />
          <line x1={-hw + 12} y1={-hh + 2} x2={-hw + 12} y2={hh - 2} stroke="#94A3B8" strokeWidth="1.2" />
          <line x1={-hw + 25} y1={-hh + 2} x2={-hw + 25} y2={hh - 2} stroke="#94A3B8" strokeWidth="1.2" />
          <line x1={-hw + 38} y1={-hh + 2} x2={-hw + 38} y2={hh - 2} stroke="#94A3B8" strokeWidth="1.2" />
          <rect x={hw - 22} y={-hh + 1} width={22} height={dimensions.h - 2} rx={4} fill={cabColor} stroke="#7C2D12" strokeWidth="1.2" />
          <path d={`M ${hw - 7} ${-hh + 4} L ${hw - 2} ${-hh + 6} L ${hw - 2} ${hh - 6} L ${hw - 7} ${hh - 4} Z`} fill="#0F172A" opacity="0.85" />
          <rect x={hw - 8} y={-hh - 3} width={4} height={3} rx={1} fill="#334155" />
          <rect x={hw - 8} y={hh} width={4} height={3} rx={1} fill="#334155" />
          <rect x={hw - 2} y={-hh + 4} width={2.5} height={5} rx={1} fill="#FEF08A" />
          <rect x={hw - 2} y={hh - 9} width={2.5} height={5} rx={1} fill="#FEF08A" />
          <rect x={-hw} y={-hh + 3} width={2.5} height={6} rx={1} fill={braking ? '#FF2E2E' : '#991B1B'} />
          <rect x={-hw} y={hh - 9} width={2.5} height={6} rx={1} fill={braking ? '#FF2E2E' : '#991B1B'} />
        </g>
      );
    }

    if (type === 'bus') {
      const busColor = color || '#2563EB';
      return (
        <g>
          <rect x={-hw + 2} y={-hh + 3} width={dimensions.w} height={dimensions.h} rx={5} fill="rgba(0,0,0,0.32)" />
          <rect x={-hw} y={-hh} width={dimensions.w} height={dimensions.h} rx={5} fill={busColor} stroke="#1E3A8A" strokeWidth="1.4" />
          <rect x={-hw + 12} y={-hh + 5} width={16} height={dimensions.h - 10} rx={2} fill="#DBEAFE" opacity="0.6" />
          <rect x={-hw + 36} y={-hh + 5} width={16} height={dimensions.h - 10} rx={2} fill="#DBEAFE" opacity="0.6" />
          <rect x={hw - 10} y={-hh + 3} width={7} height={dimensions.h - 6} rx={2} fill="#0F172A" opacity="0.88" />
          <rect x={hw - 2} y={-hh + 4} width={2.5} height={5} rx={1} fill="#FEF08A" />
          <rect x={hw - 2} y={hh - 9} width={2.5} height={5} rx={1} fill="#FEF08A" />
          <rect x={-hw} y={-hh + 4} width={2.5} height={6} rx={1} fill={braking ? '#FF2E2E' : '#991B1B'} />
          <rect x={-hw} y={hh - 10} width={2.5} height={6} rx={1} fill={braking ? '#FF2E2E' : '#991B1B'} />
        </g>
      );
    }

    if (type === 'auto') {
      return (
        <g>
          <path
            d={`M ${-hw + 2} ${-hh + 3} L ${hw - 8} ${-hh + 3} Q ${hw + 3} 3 ${hw - 8} ${hh + 3} L ${-hw + 2} ${hh + 3} Z`}
            fill="rgba(0,0,0,0.3)"
          />
          <path
            d={`M ${-hw} ${-hh} L ${hw - 10} ${-hh} Q ${hw + 2} 0 ${hw - 10} ${hh} L ${-hw} ${hh} Z`}
            fill={color || '#15803D'}
            stroke="#052E16"
            strokeWidth="1.2"
          />
          <rect x={-hw + 3} y={-hh + 2.5} width={20} height={dimensions.h - 5} rx={3} fill="#FACC15" stroke="#CA8A04" strokeWidth="0.9" />
          <path d={`M ${hw - 11} ${-hh + 4} Q ${hw - 5} 0 ${hw - 11} ${hh - 4} Z`} fill="#0F172A" opacity="0.85" />
          <circle cx={hw - 2} cy={0} r={2.5} fill="#FEF08A" />
          <rect x={-hw} y={-hh + 3} width={2} height={4} rx={0.8} fill={braking ? '#FF2E2E' : '#991B1B'} />
          <rect x={-hw} y={hh - 7} width={2} height={4} rx={0.8} fill={braking ? '#FF2E2E' : '#991B1B'} />
        </g>
      );
    }

    if (type === 'bike') {
      const bikeColor = color || '#E11D48';
      return (
        <g>
          <rect x={-hw + 1} y={-3} width={dimensions.w} height={8} rx={4} fill="rgba(0,0,0,0.28)" />
          <rect x={-hw} y={-2} width={8} height={4} rx={1.5} fill="#0F172A" />
          <rect x={hw - 8} y={-2} width={8} height={4} rx={1.5} fill="#0F172A" />
          <rect x={-hw + 4} y={-3.5} width={dimensions.w - 8} height={7} rx={3} fill={bikeColor} stroke="#0F172A" strokeWidth="0.8" />
          <line x1={hw - 8} y1={-hh} x2={hw - 8} y2={hh} stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          <circle cx={-1} cy={0} r={4.5} fill="#F8FAFC" stroke="#334155" strokeWidth="1.2" />
          <circle cx={hw - 1} cy={0} r={2} fill="#FEF08A" />
          <rect x={-hw} y={-2} width={2} height={4} rx={0.8} fill={braking ? '#FF2E2E' : '#991B1B'} />
        </g>
      );
    }

    const bodyColor = color || (isHero ? '#0EA5E9' : '#E2E8F0');
    const roofColor = isHero ? '#38BDF8' : '#F8FAFC';

    return (
      <g>
        <rect x={-hw + 2} y={-hh + 3} width={dimensions.w} height={dimensions.h} rx={6} fill="rgba(0,0,0,0.32)" />
        <rect x={-hw + 7} y={-hh - 1.5} width={9} height={3} rx={1} fill="#0F172A" />
        <rect x={hw - 16} y={-hh - 1.5} width={9} height={3} rx={1} fill="#0F172A" />
        <rect x={-hw + 7} y={hh - 1.5} width={9} height={3} rx={1} fill="#0F172A" />
        <rect x={hw - 16} y={hh - 1.5} width={9} height={3} rx={1} fill="#0F172A" />
        <rect
          x={-hw}
          y={-hh}
          width={dimensions.w}
          height={dimensions.h}
          rx={6}
          fill={bodyColor}
          stroke={isHero ? '#0369A1' : '#334155'}
          strokeWidth="1.3"
        />
        <rect x={hw - 16} y={-hh - 3} width={3.5} height={3} rx={1} fill={bodyColor} stroke="#334155" strokeWidth="0.7" />
        <rect x={hw - 16} y={hh} width={3.5} height={3} rx={1} fill={bodyColor} stroke="#334155" strokeWidth="0.7" />
        <path
          d={`M ${hw - 16} ${-hh + 3} L ${hw - 9} ${-hh + 4.5} L ${hw - 9} ${hh - 4.5} L ${hw - 16} ${hh - 3} Z`}
          fill="#0F172A"
          opacity="0.85"
        />
        <path
          d={`M ${-hw + 5} ${-hh + 4} L ${-hw + 10} ${-hh + 3} L ${-hw + 10} ${hh - 3} L ${-hw + 5} ${hh - 4} Z`}
          fill="#0F172A"
          opacity="0.8"
        />
        <rect x={-hw + 11} y={-hh + 3.5} width={dimensions.w - 28} height={dimensions.h - 7} rx={3} fill={roofColor} opacity="0.75" />
        <rect x={hw - 2.2} y={-hh + 3.5} width={2.2} height={4.5} rx={1} fill="#FEF08A" />
        <rect x={hw - 2.2} y={hh - 8} width={2.2} height={4.5} rx={1} fill="#FEF08A" />
        <rect x={-hw} y={-hh + 3.5} width={2.5} height={5} rx={1} fill={braking ? '#FF1F1F' : '#991B1B'} />
        <rect x={-hw} y={hh - 8.5} width={2.5} height={5} rx={1} fill={braking ? '#FF1F1F' : '#991B1B'} />
        {braking && (
          <>
            <circle cx={-hw - 2} cy={-hh + 6} r={5} fill="#EF4444" opacity="0.35" />
            <circle cx={-hw - 2} cy={hh - 6} r={5} fill="#EF4444" opacity="0.35" />
          </>
        )}
      </g>
    );
  };

  return (
    <g transform={`translate(${x}, ${y})`}>
      {isHero && (
        <circle
          cx={0}
          cy={0}
          r={Math.max(hw, hh) + 8}
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          opacity="0.75"
        />
      )}

      <g transform={`rotate(${angle})`}>
        {renderHeadlightCone()}
        {renderShape()}

        {showLeft && (
          <>
            <BlinkingLight cx={hw - 2} cy={-hh + 1.5} />
            <BlinkingLight cx={-hw + 2} cy={-hh + 1.5} />
          </>
        )}

        {showRight && (
          <>
            <BlinkingLight cx={hw - 2} cy={hh - 1.5} />
            <BlinkingLight cx={-hw + 2} cy={hh - 1.5} />
          </>
        )}
      </g>

      {label && (
        <g transform={`translate(0, ${-hh - 15})`}>
          <rect
            x={-Math.max(24, label.length * 3.8 + 10)}
            y={-10}
            width={Math.max(48, label.length * 7.6 + 20)}
            height={17}
            rx={8.5}
            fill={isHero ? '#0284C7' : '#0F172A'}
            opacity="0.92"
          />
          <text
            x={0}
            y={2}
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="#FFFFFF"
            style={{ pointerEvents: 'none', userSelect: 'none' }}
          >
            {label}
          </text>
        </g>
      )}
    </g>
  );
};
