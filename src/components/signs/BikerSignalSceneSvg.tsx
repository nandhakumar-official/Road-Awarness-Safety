import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BikerGroupSignal } from '../../data/bikerSignals';

interface BikerSignalSceneSvgProps {
  pose: BikerGroupSignal['pose'];
}

const BlinkerDot: React.FC<{
  cx: number;
  cy: number;
  active: boolean;
  reduced: boolean;
}> = ({ cx, cy, active, reduced }) => {
  if (!active) {
    return <circle cx={cx} cy={cy} r="3" fill="#475569" />;
  }
  return (
    <g>
      {!reduced && (
        <motion.circle
          cx={cx}
          cy={cy}
          r="7"
          fill="#FBBF24"
          animate={{ opacity: [0.65, 0, 0.65], scale: [0.85, 1.4, 0.85] }}
          transition={{ duration: 0.6, repeat: Infinity }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />
      )}
      <motion.circle
        cx={cx}
        cy={cy}
        r="3.6"
        fill="#FBBF24"
        animate={reduced ? undefined : { opacity: [1, 0.2, 1] }}
        transition={{ duration: 0.6, repeat: Infinity }}
      />
    </g>
  );
};

export const BikerSignalSceneSvg: React.FC<BikerSignalSceneSvgProps> = ({
  pose,
}) => {
  const prefersReduced = Boolean(useReducedMotion());

  const leftBlinker =
    pose === 'left-turn' ||
    pose === 'pull-off' ||
    pose === 'food-break' ||
    pose === 'tea-break' ||
    pose === 'water-break' ||
    pose === 'fuel-stop' ||
    pose === 'mechanical-stop';

  const rightBlinker = pose === 'right-turn' || pose === 'mechanical-stop';

  const braking =
    pose === 'stop' ||
    pose === 'slow-down' ||
    pose === 'pull-off' ||
    pose === 'mechanical-stop' ||
    pose === 'food-break' ||
    pose === 'tea-break' ||
    pose === 'water-break' ||
    pose === 'fuel-stop';

  const showShoulder =
    pose === 'pull-off' ||
    pose === 'food-break' ||
    pose === 'tea-break' ||
    pose === 'water-break' ||
    pose === 'fuel-stop' ||
    pose === 'mechanical-stop';

  const renderAnimatedAction = () => {
    switch (pose) {
      case 'single-file':
        return (
          <g>
            {/* Left arm raised with 1 index finger */}
            <motion.g
              animate={prefersReduced ? undefined : { y: [0, -3.5, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M110 71 L86 58 L86 30"
                stroke="#34D399"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <circle cx="86" cy="27" r="4.5" fill="#FDE68A" />
              <line
                x1="86"
                y1="25"
                x2="86"
                y2="12"
                stroke="#FDE68A"
                strokeWidth="3.8"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Left mini diagram: 3 bikes forming 1 straight line */}
            <rect
              x="12"
              y="14"
              width="58"
              height="68"
              rx="8"
              fill="#0F172A"
              stroke="#334155"
              strokeWidth="1.2"
            />
            <line
              x1="41"
              y1="20"
              x2="41"
              y2="68"
              stroke="#34D399"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              opacity="0.65"
            />
            {[26, 42, 58].map((by, idx) => (
              <motion.g
                key={idx}
                animate={
                  prefersReduced
                    ? undefined
                    : { x: [idx % 2 === 0 ? -9 : 9, 0, 0] }
                }
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                }}
              >
                <rect x="37" y={by - 4} width="8" height="10" rx="3" fill="#34D399" />
              </motion.g>
            ))}
            <text
              x="41"
              y="77"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="800"
              fill="#A7F3D0"
            >
              1 LINE
            </text>
          </g>
        );

      case 'double-file':
        return (
          <g>
            {/* Left arm raised with 2 fingers (V-sign) */}
            <motion.g
              animate={prefersReduced ? undefined : { y: [0, -3.5, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M110 71 L86 58 L86 30"
                stroke="#34D399"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <circle cx="86" cy="28" r="4.5" fill="#FDE68A" />
              <line
                x1="84"
                y1="26"
                x2="79"
                y2="13"
                stroke="#FDE68A"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <line
                x1="88"
                y1="26"
                x2="93"
                y2="13"
                stroke="#FDE68A"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Left mini diagram: bikes spreading to staggered zig-zag */}
            <rect
              x="12"
              y="14"
              width="58"
              height="68"
              rx="8"
              fill="#0F172A"
              stroke="#334155"
              strokeWidth="1.2"
            />
            {[
              { x: 30, y: 24, dir: 1 },
              { x: 52, y: 38, dir: -1 },
              { x: 30, y: 52, dir: 1 },
            ].map((b, idx) => (
              <motion.rect
                key={idx}
                x={b.x - 4}
                y={b.y - 4}
                width="8"
                height="10"
                rx="3"
                fill="#38BDF8"
                animate={
                  prefersReduced ? undefined : { x: [b.dir * 8, 0, 0] }
                }
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                }}
              />
            ))}
            <text
              x="41"
              y="77"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="800"
              fill="#BAE6FD"
            >
              2x ZIG-ZAG
            </text>
          </g>
        );

      case 'slow-down':
        return (
          <g>
            {/* Left arm extended horizontally, sweeping up & down */}
            <motion.g
              style={{ transformOrigin: '110px 71px' }}
              animate={prefersReduced ? undefined : { rotate: [-15, 18, -15] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M110 71 L68 71"
                stroke="#34D399"
                strokeWidth="7.5"
                strokeLinecap="round"
                fill="none"
              />
              <rect x="57" y="67" width="12" height="7" rx="3.5" fill="#FDE68A" />
            </motion.g>

            {/* Downward slowing chevrons */}
            {[0, 1, 2].map((i) => (
              <motion.path
                key={i}
                d={`M42 ${54 + i * 11} L52 ${62 + i * 11} L62 ${54 + i * 11}`}
                stroke="#FBBF24"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                animate={
                  prefersReduced ? undefined : { opacity: [0.2, 1, 0.2] }
                }
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  delay: i * 0.22,
                }}
              />
            ))}

            <rect x="14" y="16" width="54" height="20" rx="6" fill="#78350F" stroke="#FBBF24" strokeWidth="1.2" />
            <text x="41" y="29" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FEF3C7">
              SLOW DOWN
            </text>
          </g>
        );

      case 'stop':
        return (
          <g>
            {/* Left arm bent 90 deg downward */}
            <motion.g
              style={{ transformOrigin: '110px 71px' }}
              animate={prefersReduced ? undefined : { rotate: [0, 6, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M110 71 L82 71 L82 100"
                stroke="#34D399"
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              {/* Open palm facing back */}
              <rect x="75" y="96" width="14" height="14" rx="4" fill="#FDE68A" />
            </motion.g>

            {/* Pulsing STOP sign cue */}
            <motion.g
              animate={prefersReduced ? undefined : { scale: [1, 1.07, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              style={{ transformOrigin: '42px 44px' }}
            >
              <polygon
                points="32,24 52,24 62,34 62,54 52,64 32,64 22,54 22,34"
                fill="#DC2626"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <text
                x="42"
                y="47"
                textAnchor="middle"
                fontSize="10"
                fontWeight="900"
                fill="#FFFFFF"
              >
                STOP
              </text>
            </motion.g>
          </g>
        );

      case 'left-turn':
        return (
          <g>
            {/* Left arm straight out */}
            <motion.g
              animate={prefersReduced ? undefined : { x: [0, -4, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M110 71 L68 71"
                stroke="#34D399"
                strokeWidth="7.5"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="65" cy="71" r="5" fill="#FDE68A" />
            </motion.g>

            {/* Sequential left arrows */}
            {[0, 1, 2].map((i) => (
              <motion.path
                key={i}
                d={`M${54 - i * 14} 38 L${44 - i * 14} 46 L${54 - i * 14} 54`}
                stroke="#FBBF24"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                animate={
                  prefersReduced ? undefined : { opacity: [0.2, 1, 0.2] }
                }
                transition={{
                  duration: 0.9,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
            <rect x="14" y="14" width="56" height="18" rx="5" fill="#0F172A" stroke="#FBBF24" strokeWidth="1" />
            <text x="42" y="26" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FDE68A">
              TURN LEFT
            </text>
          </g>
        );

      case 'right-turn':
        return (
          <g>
            {/* Left arm bent 90 deg upward (right hand stays on throttle!) */}
            <motion.g
              animate={prefersReduced ? undefined : { y: [0, -3, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M110 71 L82 71 L82 36"
                stroke="#34D399"
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <rect x="76" y="27" width="12" height="12" rx="4" fill="#FDE68A" />
            </motion.g>

            {/* Sequential right arrows on the right side */}
            {[0, 1, 2].map((i) => (
              <motion.path
                key={i}
                d={`M${166 + i * 12} 42 L${174 + i * 12} 50 L${166 + i * 12} 58`}
                stroke="#FBBF24"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                animate={
                  prefersReduced ? undefined : { opacity: [0.2, 1, 0.2] }
                }
                transition={{
                  duration: 0.9,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
            <rect x="152" y="14" width="58" height="18" rx="5" fill="#0F172A" stroke="#FBBF24" strokeWidth="1" />
            <text x="181" y="26" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#FDE68A">
              TURN RIGHT
            </text>
          </g>
        );

      case 'follow-me':
        return (
          <g>
            {/* Left arm raised & sweeping forward over helmet */}
            <motion.g
              style={{ transformOrigin: '110px 71px' }}
              animate={prefersReduced ? undefined : { rotate: [-14, 14, -14] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M110 71 L86 42 L114 22"
                stroke="#34D399"
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <circle cx="117" cy="20" r="5" fill="#FDE68A" />
            </motion.g>

            {/* Forward motion chevrons */}
            {[0, 1, 2].map((i) => (
              <motion.path
                key={i}
                d={`M${34} ${68 - i * 14} L${46} ${58 - i * 14} L${58} ${68 - i * 14}`}
                stroke="#38BDF8"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                animate={
                  prefersReduced
                    ? undefined
                    : { opacity: [0.2, 1, 0.2], y: [3, -3, 3] }
                }
                transition={{
                  duration: 1.1,
                  repeat: Infinity,
                  delay: i * 0.18,
                }}
              />
            ))}
            <rect x="14" y="14" width="60" height="18" rx="5" fill="#0C4A6E" stroke="#38BDF8" strokeWidth="1" />
            <text x="44" y="26" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#E0F2FE">
              FOLLOW ME
            </text>
          </g>
        );

      case 'pull-off':
        return (
          <g>
            {/* Left arm pointing toward left road shoulder */}
            <motion.g
              animate={prefersReduced ? undefined : { x: [-4, 2, -4], y: [0, 3, 0] }}
              transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M110 71 L76 80 L58 92"
                stroke="#34D399"
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <circle cx="55" cy="94" r="5" fill="#FDE68A" />
            </motion.g>

            {/* Curved dashed path onto left shoulder */}
            <motion.path
              d="M95 108 Q70 100 42 78"
              stroke="#34D399"
              strokeWidth="3"
              strokeDasharray="5 4"
              fill="none"
              animate={prefersReduced ? undefined : { opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
            <polygon points="37,74 47,75 42,84" fill="#34D399" />

            <rect x="12" y="14" width="60" height="20" rx="6" fill="#064E3B" stroke="#34D399" strokeWidth="1.2" />
            <text x="42" y="27" textAnchor="middle" fontSize="8" fontWeight="800" fill="#D1FAE5">
              PULL OFF
            </text>
          </g>
        );

      case 'food-break':
        return (
          <g>
            {/* Animated left arm bringing pinched fingers to helmet chin */}
            <motion.g
              animate={
                prefersReduced
                  ? undefined
                  : { y: [7, -4, 7], x: [-4, 2, -4] }
              }
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M110 71 L86 64 L106 52"
                stroke="#34D399"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <circle cx="109" cy="50" r="5" fill="#FDE68A" />
            </motion.g>

            {/* Big Food / Restaurant badge */}
            <rect
              x="12"
              y="16"
              width="62"
              height="56"
              rx="10"
              fill="#451A03"
              stroke="#FBBF24"
              strokeWidth="1.5"
            />
            {/* Plate + fork + spoon */}
            <circle cx="43" cy="39" r="12" fill="none" stroke="#FDE68A" strokeWidth="2" />
            <line x1="25" y1="27" x2="25" y2="51" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M22 27 V34 C22 36 28 36 28 34 V27" fill="none" stroke="#FBBF24" strokeWidth="1.8" />
            <ellipse cx="61" cy="31" rx="3.2" ry="4.5" fill="#FBBF24" />
            <line x1="61" y1="35" x2="61" y2="51" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
            <text x="43" y="65" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FEF3C7">
              FOOD BREAK
            </text>
          </g>
        );

      case 'tea-break':
        return (
          <g>
            {/* Animated left arm lifting cup toward helmet visor */}
            <motion.g
              animate={
                prefersReduced
                  ? undefined
                  : { y: [8, -5, 8], rotate: [8, -6, 8] }
              }
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '100px 64px' }}
            >
              <path
                d="M110 71 L86 64 L96 46"
                stroke="#34D399"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              {/* Cup in hand */}
              <rect x="91" y="36" width="11" height="10" rx="2" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.2" />
            </motion.g>

            {/* Big Steaming Chai / Tea Badge */}
            <rect
              x="12"
              y="16"
              width="62"
              height="56"
              rx="10"
              fill="#422006"
              stroke="#F59E0B"
              strokeWidth="1.5"
            />
            <path d="M31 40 H52 V49 C52 54 47 57 41.5 57 C36 57 31 54 31 49 Z" fill="#FDE68A" />
            <path d="M52 42 H56 C58 42 59 44 59 46 C59 48 57 50 52 50" stroke="#FDE68A" strokeWidth="2.2" fill="none" />
            {[36, 42, 48].map((sx, idx) => (
              <motion.path
                key={idx}
                d={`M${sx} 35 Q${sx + 3} 30 ${sx} 25`}
                stroke="#FBBF24"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                animate={
                  prefersReduced
                    ? undefined
                    : { y: [2, -4, 2], opacity: [0.3, 1, 0.3] }
                }
                transition={{
                  duration: 1.3,
                  repeat: Infinity,
                  delay: idx * 0.2,
                }}
              />
            ))}
            <text x="43" y="67" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FEF3C7">
              TEA / CHAI
            </text>
          </g>
        );

      case 'water-break':
        return (
          <g>
            {/* Left arm raising bottle/hand to chin/chest */}
            <motion.g
              animate={prefersReduced ? undefined : { y: [6, -4, 6] }}
              transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M110 71 L86 64 L100 50"
                stroke="#34D399"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <rect x="97" y="40" width="8" height="12" rx="2.5" fill="#38BDF8" />
            </motion.g>

            {/* Big Hydration Badge */}
            <rect
              x="12"
              y="16"
              width="62"
              height="56"
              rx="10"
              fill="#082F49"
              stroke="#38BDF8"
              strokeWidth="1.5"
            />
            <motion.path
              d="M43 24 C50 34 52 40 43 48 C34 40 36 34 43 24 Z"
              fill="#38BDF8"
              animate={prefersReduced ? undefined : { scale: [0.95, 1.08, 0.95] }}
              transition={{ duration: 1.3, repeat: Infinity }}
              style={{ transformOrigin: '43px 38px' }}
            />
            <text x="43" y="64" textAnchor="middle" fontSize="8" fontWeight="800" fill="#E0F2FE">
              WATER STOP
            </text>
          </g>
        );

      case 'fuel-stop':
        return (
          <g>
            {/* Left arm tapping repeatedly on fuel tank */}
            <motion.g
              animate={prefersReduced ? undefined : { y: [-5, 4, -5] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M110 71 L92 84 L112 88"
                stroke="#34D399"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <circle cx="115" cy="88" r="4.5" fill="#FDE68A" />
            </motion.g>

            {/* Tap ripple on fuel tank */}
            {!prefersReduced && (
              <motion.circle
                cx="120"
                cy="88"
                r="7"
                fill="none"
                stroke="#FBBF24"
                strokeWidth="2"
                animate={{ scale: [0.6, 1.6], opacity: [1, 0] }}
                transition={{ duration: 0.9, repeat: Infinity }}
                style={{ transformOrigin: '120px 88px' }}
              />
            )}

            {/* Big Fuel Pump Badge */}
            <rect
              x="12"
              y="16"
              width="62"
              height="56"
              rx="10"
              fill="#451A03"
              stroke="#F59E0B"
              strokeWidth="1.5"
            />
            <rect x="31" y="25" width="18" height="26" rx="2.5" fill="#FBBF24" />
            <rect x="34" y="28" width="12" height="8" rx="1" fill="#1E293B" />
            <path d="M49 30 L55 33 V46 H49" stroke="#FBBF24" strokeWidth="2.5" fill="none" />
            <text x="43" y="64" textAnchor="middle" fontSize="8" fontWeight="800" fill="#FEF3C7">
              FUEL PUMP
            </text>
          </g>
        );

      case 'hazard-left':
        return (
          <g>
            {/* Left arm pointing down toward pothole */}
            <motion.g
              animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M110 71 L74 96"
                stroke="#34D399"
                strokeWidth="7.5"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="71" cy="98" r="4.5" fill="#FDE68A" />
            </motion.g>

            {/* Visible pothole / gravel hazard on road */}
            <ellipse cx="48" cy="108" rx="15" ry="6" fill="#0F172A" stroke="#F59E0B" strokeWidth="2" />
            {!prefersReduced && (
              <motion.ellipse
                cx="48"
                cy="108"
                rx="18"
                ry="8"
                fill="none"
                stroke="#FBBF24"
                strokeWidth="2"
                animate={{ scale: [0.9, 1.35], opacity: [0.9, 0] }}
                transition={{ duration: 1.1, repeat: Infinity }}
                style={{ transformOrigin: '48px 108px' }}
              />
            )}
            <rect x="14" y="14" width="60" height="20" rx="6" fill="#78350F" stroke="#FBBF24" strokeWidth="1.2" />
            <text x="44" y="27" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#FEF3C7">
              POTHOLE!
            </text>
          </g>
        );

      case 'mechanical-stop':
        return (
          <g>
            {/* Left arm waving down toward rear tyre */}
            <motion.g
              style={{ transformOrigin: '110px 71px' }}
              animate={prefersReduced ? undefined : { rotate: [-10, 12, -10] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M110 71 L80 96"
                stroke="#34D399"
                strokeWidth="7.5"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="78" cy="98" r="4.5" fill="#FDE68A" />
            </motion.g>

            {/* Mechanical / Wrench Warning Badge */}
            <rect
              x="12"
              y="16"
              width="62"
              height="56"
              rx="10"
              fill="#450A0A"
              stroke="#F87171"
              strokeWidth="1.5"
            />
            <path
              d="M34 48 L48 34 M45 28 C48 26 53 28 53 32 C53 35 49 36 47 35 L36 46 C37 49 35 53 31 52 C28 51 28 47 31 45"
              stroke="#FCA5A5"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
            <text x="43" y="64" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#FECACA">
              BIKE ISSUE
            </text>
          </g>
        );

      case 'blinker-on':
        return (
          <g>
            {/* Left arm extended with blinking fist/open hand pulse */}
            <path
              d="M110 71 L74 62"
              stroke="#34D399"
              strokeWidth="7.5"
              strokeLinecap="round"
              fill="none"
            />
            <motion.circle
              cx="68"
              cy="60"
              r="7.5"
              fill="#FBBF24"
              animate={
                prefersReduced
                  ? undefined
                  : { scale: [0.65, 1.25, 0.65], opacity: [0.5, 1, 0.5] }
              }
              transition={{ duration: 0.7, repeat: Infinity }}
              style={{ transformOrigin: '68px 60px' }}
            />
            {/* Blinking light rays */}
            {[
              'M55 54 L49 50',
              'M54 62 L46 62',
              'M58 69 L51 74',
              'M64 47 L61 40',
            ].map((d, i) => (
              <motion.path
                key={i}
                d={d}
                stroke="#FDE68A"
                strokeWidth="2.5"
                strokeLinecap="round"
                animate={prefersReduced ? undefined : { opacity: [0, 1, 0] }}
                transition={{ duration: 0.7, repeat: Infinity }}
              />
            ))}

            <rect x="12" y="14" width="66" height="20" rx="6" fill="#78350F" stroke="#FBBF24" strokeWidth="1.2" />
            <text x="45" y="27" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#FEF3C7">
              BLINKER ON!
            </text>
          </g>
        );

      case 'police-ahead':
        return (
          <g>
            {/* Left arm tapping top of helmet */}
            <motion.g
              animate={prefersReduced ? undefined : { y: [-6, 2, -6] }}
              transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M110 71 L86 44 L118 28"
                stroke="#34D399"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <rect x="116" y="25" width="16" height="6" rx="3" fill="#FDE68A" />
            </motion.g>

            {/* Tap ripples above helmet */}
            {!prefersReduced && (
              <motion.path
                d="M116 20 Q128 12 140 20"
                stroke="#38BDF8"
                strokeWidth="2.2"
                fill="none"
                strokeLinecap="round"
                animate={{ y: [0, -5], opacity: [1, 0] }}
                transition={{ duration: 0.75, repeat: Infinity }}
              />
            )}

            {/* Police / Speed Check Badge */}
            <rect
              x="12"
              y="16"
              width="64"
              height="56"
              rx="10"
              fill="#172554"
              stroke="#60A5FA"
              strokeWidth="1.5"
            />
            <motion.circle
              cx="36"
              cy="34"
              r="6"
              fill="#EF4444"
              animate={prefersReduced ? undefined : { opacity: [1, 0.25, 1] }}
              transition={{ duration: 0.6, repeat: Infinity }}
            />
            <motion.circle
              cx="52"
              cy="34"
              r="6"
              fill="#3B82F6"
              animate={prefersReduced ? undefined : { opacity: [0.25, 1, 0.25] }}
              transition={{ duration: 0.6, repeat: Infinity }}
            />
            <text x="44" y="54" textAnchor="middle" fontSize="8" fontWeight="800" fill="#DBEAFE">
              POLICE /
            </text>
            <text x="44" y="64" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#93C5FD">
              SPEED CHECK
            </text>
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 220 124"
      className="w-full h-36 bg-[#131924] block"
      aria-hidden="true"
    >
      {/* Left road shoulder when pulling off / taking a break */}
      {showShoulder && (
        <rect x="0" y="76" width="66" height="48" fill="#14532D" opacity="0.55" />
      )}

      {/* Asphalt road surface */}
      <rect
        x={showShoulder ? 66 : 0}
        y="76"
        width={showShoulder ? 154 : 220}
        height="48"
        fill="#1E293B"
      />
      <line
        x1={showShoulder ? 66 : 0}
        y1="76"
        x2="220"
        y2="76"
        stroke={showShoulder ? '#FDE68A' : '#334155'}
        strokeWidth="2"
      />

      {/* Animated moving dashed road markings for riding feel */}
      <motion.line
        x1="176"
        y1="78"
        x2="176"
        y2="124"
        stroke="#64748B"
        strokeWidth="2.5"
        strokeDasharray="7 7"
        animate={prefersReduced ? undefined : { strokeDashoffset: [0, -14] }}
        transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}
      />

      {/* Rear-view Motorcycle */}
      <g>
        {/* Rear Tyre */}
        <rect x="122" y="94" width="12" height="24" rx="4.5" fill="#090D16" stroke="#334155" strokeWidth="1.2" />
        {/* Exhaust pipes */}
        <rect x="115" y="102" width="5" height="12" rx="2" fill="#64748B" />
        <rect x="136" y="102" width="5" height="12" rx="2" fill="#64748B" />
        {/* Tail / Brake light */}
        <motion.rect
          x="120"
          y="87"
          width="16"
          height="7"
          rx="3"
          fill={braking ? '#FF2E2E' : '#B91C1C'}
          animate={
            braking && !prefersReduced ? { opacity: [0.75, 1, 0.75] } : undefined
          }
          transition={{ duration: 0.7, repeat: Infinity }}
        />

        {/* Left & Right Blinkers */}
        <BlinkerDot cx={112} cy={90} active={leftBlinker} reduced={prefersReduced} />
        <BlinkerDot cx={144} cy={90} active={rightBlinker} reduced={prefersReduced} />

        {/* Handlebars + ORVM Mirrors */}
        <line
          x1="98"
          y1="62"
          x2="158"
          y2="62"
          stroke="#94A3B8"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <ellipse cx="97" cy="56" rx="4.5" ry="2.8" fill="#475569" stroke="#CBD5E1" strokeWidth="0.8" />
        <ellipse cx="159" cy="56" rx="4.5" ry="2.8" fill="#475569" stroke="#CBD5E1" strokeWidth="0.8" />

        {/* Rider Riding Jacket Torso */}
        <rect
          x="110"
          y="63"
          width="36"
          height="26"
          rx="9"
          fill="#0F172A"
          stroke="#475569"
          strokeWidth="1.5"
        />
        {/* High-vis vest stripes */}
        <line x1="118" y1="64" x2="118" y2="88" stroke="#34D399" strokeWidth="2.5" opacity="0.85" />
        <line x1="138" y1="64" x2="138" y2="88" stroke="#34D399" strokeWidth="2.5" opacity="0.85" />

        {/* Right arm ALWAYS gripping throttle & front brake */}
        <path
          d="M146 70 L156 64"
          stroke="#94A3B8"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <circle cx="157" cy="63" r="4" fill="#CBD5E1" />

        {/* Helmet (rear view) */}
        <circle
          cx="128"
          cy="45"
          r="13.5"
          fill="#F8FAFC"
          stroke="#334155"
          strokeWidth="2"
        />
        {/* Helmet center stripe */}
        <rect x="126.5" y="32" width="3" height="25" rx="1.5" fill="#10B981" />
        <path d="M117 51 Q128 56 139 51" stroke="#334155" strokeWidth="2" fill="none" />
      </g>

      {/* Pose-specific animated left arm + clear road/break badge */}
      {renderAnimatedAction()}
    </svg>
  );
};
