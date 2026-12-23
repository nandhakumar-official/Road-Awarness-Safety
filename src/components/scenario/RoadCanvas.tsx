import React from 'react';
import { Language, RoadConfig, RoadProp } from '../../types/scenario';
import { t } from '../../data/i18n';

interface RoadCanvasProps {
  road: RoadConfig;
  language: Language;
}

const AsphaltArrow: React.FC<{ x: number; y: number; angle?: number }> = ({
  x,
  y,
  angle = 0,
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${angle})`} opacity="0.24">
    <path
      d="M -16 0 L 10 0 M 2 -7 L 12 0 L 2 7"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>
);

const RoadsideTrees: React.FC<{ positions: Array<{ x: number; y: number }> }> = ({
  positions,
}) => (
  <g>
    {positions.map((pos, idx) => (
      <g key={idx} transform={`translate(${pos.x}, ${pos.y})`}>
        <circle cx={2} cy={3} r={14} fill="rgba(0,0,0,0.14)" />
        <circle cx={0} cy={0} r={14} fill="#3F7D4C" />
        <circle cx={-3} cy={-3} r={8} fill="#529B60" />
      </g>
    ))}
  </g>
);

const PropRenderer: React.FC<{ prop: RoadProp; language: Language }> = ({
  prop,
  language,
}) => {
  const w = prop.width ?? 110;
  const h = prop.height ?? 32;

  switch (prop.type) {
    case 'construction':
      return (
        <g transform={`translate(${prop.x}, ${prop.y})`}>
          {/* Work zone striped box */}
          <rect
            x={-w / 2}
            y={-h / 2}
            width={w}
            height={h}
            rx={6}
            fill="#F97316"
            fillOpacity="0.26"
            stroke="#FB923C"
            strokeWidth="2"
            strokeDasharray="8 6"
          />
          {/* Orange cones */}
          {[-w / 2 + 10, -w / 6, w / 6, w / 2 - 10].map((cx, i) => (
            <g key={i} transform={`translate(${cx}, 0)`}>
              <circle cx={0} cy={0} r={6.5} fill="#EA580C" stroke="#FFF7ED" strokeWidth="1.5" />
              <circle cx={0} cy={0} r={2.5} fill="#FFFFFF" />
            </g>
          ))}
          {prop.label && (
            <g transform={`translate(0, ${-h / 2 - 12})`}>
              <rect x={-64} y={-9} width={128} height={18} rx={9} fill="#9A3412" />
              <text x={0} y={3.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF7ED">
                {t(prop.label, language)}
              </text>
            </g>
          )}
        </g>
      );

    case 'gate':
      return (
        <g transform={`translate(${prop.x}, ${prop.y})`}>
          {/* Driveway apron connecting gate to road */}
          <rect x={-w / 2} y={0} width={w} height={46} fill="#334155" />
          {/* Building / Theatre / Hotel */}
          <rect x={-w / 2 - 18} y={-32} width={w + 36} height={34} rx={6} fill="#475569" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Gate pillars */}
          <rect x={-w / 2 - 4} y={-2} width={10} height={12} rx={2} fill="#F59E0B" />
          <rect x={w / 2 - 6} y={-2} width={10} height={12} rx={2} fill="#F59E0B" />
          {prop.label && (
            <text x={0} y={-11} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#F8FAFC">
              {t(prop.label, language)}
            </text>
          )}
        </g>
      );

    case 'building':
      return (
        <g transform={`translate(${prop.x}, ${prop.y})`}>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="#334155" stroke="#94A3B8" strokeWidth="1.5" />
          {prop.label && (
            <text x={0} y={4} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#F8FAFC">
              {t(prop.label, language)}
            </text>
          )}
        </g>
      );

    case 'zebra':
      return (
        <g transform={`translate(${prop.x}, ${prop.y}) rotate(${prop.rotation ?? 0})`}>
          {Array.from({ length: 7 }).map((_, idx) => {
            const offset = -h / 2 + 8 + idx * ((h - 16) / 6);
            return (
              <rect
                key={idx}
                x={-w / 2}
                y={offset - 4}
                width={w}
                height={8}
                rx={1.5}
                fill="#F8FAFC"
                opacity="0.92"
              />
            );
          })}
        </g>
      );

    case 'speed-breaker':
      return (
        <g transform={`translate(${prop.x}, ${prop.y}) rotate(${prop.rotation ?? 0})`}>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={4} fill="#FACC15" stroke="#0F172A" strokeWidth="1" />
          {[-w / 3, 0, w / 3].map((sx, idx) => (
            <rect key={idx} x={sx - 6} y={-h / 2} width={12} height={h} fill="#0F172A" opacity="0.82" />
          ))}
        </g>
      );

    case 'traffic-light': {
      const st = prop.state || 'red';
      return (
        <g transform={`translate(${prop.x}, ${prop.y})`}>
          <rect x={-10} y={-24} width={20} height={48} rx={6} fill="#0F172A" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx={0} cy={-13} r={5} fill={st === 'red' ? '#EF4444' : '#450A0A'} />
          <circle cx={0} cy={0} r={5} fill={st === 'amber' ? '#F59E0B' : '#451A03'} />
          <circle cx={0} cy={13} r={5} fill={st === 'green' ? '#22C55E' : '#052E16'} />
        </g>
      );
    }

    case 'railway-gate':
      return (
        <g transform={`translate(${prop.x}, ${prop.y})`}>
          {/* Railway tracks */}
          <rect x={-26} y={-210} width={52} height={420} fill="#57534E" />
          <line x1={-14} y1={-210} x2={-14} y2={210} stroke="#CBD5E1" strokeWidth="3.5" />
          <line x1={14} y1={-210} x2={14} y2={210} stroke="#CBD5E1" strokeWidth="3.5" />
          {Array.from({ length: 18 }).map((_, i) => (
            <rect key={i} x={-20} y={-200 + i * 24} width={40} height={5} fill="#292524" />
          ))}
          {/* Boom barrier arms */}
          {prop.state === 'closed' && (
            <>
              <rect x={-48} y={-100} width={8} height={190} rx={3} fill="#FACC15" stroke="#DC2626" strokeWidth="2" />
              <rect x={40} y={-100} width={8} height={190} rx={3} fill="#FACC15" stroke="#DC2626" strokeWidth="2" />
            </>
          )}
        </g>
      );

    case 'toll-booth':
      return (
        <g transform={`translate(${prop.x}, ${prop.y})`}>
          <rect x={-22} y={-18} width={44} height={36} rx={5} fill="#1D4ED8" stroke="#DBEAFE" strokeWidth="1.5" />
          <text x={0} y={4} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFFFFF">
            {prop.label ? t(prop.label, language) : 'FASTag'}
          </text>
        </g>
      );

    case 'breakdown-triangle':
      return (
        <g transform={`translate(${prop.x}, ${prop.y})`}>
          <polygon points="0,-10 10,8 -10,8" fill="none" stroke="#EF4444" strokeWidth="3" />
          <polygon points="0,-6 6,5 -6,5" fill="#FCA5A5" opacity="0.6" />
        </g>
      );

    case 'sign': {
      const variant = prop.signVariant || 'school';
      const isCircle = variant === 'no-horn' || variant === 'speed-limit' || variant === 'keep-left';
      const isOctagon = variant === 'stop';
      return (
        <g transform={`translate(${prop.x}, ${prop.y})`}>
          {isOctagon ? (
            <polygon points="-10,-16 10,-16 16,-10 16,10 10,16 -10,16 -16,10 -16,-10" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
          ) : isCircle ? (
            <circle
              cx={0}
              cy={0}
              r={16}
              fill={variant === 'keep-left' ? '#1D4ED8' : '#FFFFFF'}
              stroke={variant === 'keep-left' ? '#FFFFFF' : '#DC2626'}
              strokeWidth="4"
            />
          ) : (
            <polygon points="0,-18 17,13 -17,13" fill="#FFFFFF" stroke="#DC2626" strokeWidth="3.5" />
          )}
          <text
            x={0}
            y={4}
            textAnchor="middle"
            fontSize="9"
            fontWeight="800"
            fill={isOctagon || variant === 'keep-left' ? '#FFFFFF' : '#0F172A'}
          >
            {prop.signText || (variant === 'stop' ? 'STOP' : '!')}
          </text>
          {prop.label && (
            <text x={0} y={29} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">
              {t(prop.label, language)}
            </text>
          )}
        </g>
      );
    }

    default:
      return null;
  }
};

export const RoadCanvas: React.FC<RoadCanvasProps> = ({ road, language }) => {
  const renderTwoLane = () => (
    <g>
      <rect x={0} y={0} width={800} height={420} fill="#CBD5B1" />
      <rect x={0} y={100} width={800} height={220} fill="#D6C7A9" />
      <rect x={0} y={120} width={800} height={180} fill="#263142" />
      <line x1={0} y1={126} x2={800} y2={126} stroke="#F8FAFC" strokeWidth="3" />
      <line x1={0} y1={294} x2={800} y2={294} stroke="#F8FAFC" strokeWidth="3" />
      {road.noOvertakingZone ? (
        <>
          <line x1={0} y1={207} x2={800} y2={207} stroke="#FACC15" strokeWidth="3" />
          <line x1={0} y1={213} x2={800} y2={213} stroke="#FACC15" strokeWidth="3" />
        </>
      ) : (
        <line x1={0} y1={210} x2={800} y2={210} stroke="#F8FAFC" strokeWidth="3.5" strokeDasharray="24 18" />
      )}
      <AsphaltArrow x={120} y={165} />
      <AsphaltArrow x={410} y={165} />
      <AsphaltArrow x={680} y={165} />
      <AsphaltArrow x={120} y={255} angle={180} />
      <AsphaltArrow x={410} y={255} angle={180} />
      <AsphaltArrow x={680} y={255} angle={180} />
      <RoadsideTrees
        positions={[
          { x: 65, y: 45 },
          { x: 240, y: 55 },
          { x: 520, y: 42 },
          { x: 710, y: 58 },
          { x: 140, y: 370 },
          { x: 430, y: 365 },
          { x: 660, y: 375 },
        ]}
      />
    </g>
  );

  const renderFourLaneDivided = () => {
    const gapX = road.medianOpeningX;
    return (
      <g>
        <rect x={0} y={0} width={800} height={420} fill="#CBD5B1" />
        <rect x={0} y={56} width={800} height={308} fill="#B8C0CC" />
        {/* Top Eastbound carriageway */}
        <rect x={0} y={70} width={800} height={120} fill="#263142" />
        <line x1={0} y1={75} x2={800} y2={75} stroke="#F8FAFC" strokeWidth="2.8" />
        <line x1={0} y1={130} x2={800} y2={130} stroke="#F8FAFC" strokeWidth="2.8" strokeDasharray="22 18" />
        <line x1={0} y1={185} x2={800} y2={185} stroke="#FACC15" strokeWidth="2.5" />

        {/* Median (with optional opening for crossing/U-turn!) */}
        {gapX ? (
          <>
            <rect x={0} y={190} width={gapX - 45} height={40} fill="#94A3B8" />
            <rect x={0} y={195} width={gapX - 45} height={30} fill="#4D7C0F" opacity="0.72" />
            <rect x={gapX - 45} y={190} width={90} height={40} fill="#263142" />
            <rect x={gapX + 45} y={190} width={800 - (gapX + 45)} height={40} fill="#94A3B8" />
            <rect x={gapX + 45} y={195} width={800 - (gapX + 45)} height={30} fill="#4D7C0F" opacity="0.72" />
          </>
        ) : (
          <>
            <rect x={0} y={190} width={800} height={40} fill="#94A3B8" />
            <rect x={0} y={195} width={800} height={30} fill="#4D7C0F" opacity="0.72" />
            {[70, 175, 290, 410, 530, 650, 745].map((sx) => (
              <circle key={sx} cx={sx} cy={210} r={8.5} fill="#22C55E" opacity="0.85" />
            ))}
          </>
        )}

        {/* Bottom Westbound carriageway */}
        <rect x={0} y={230} width={800} height={120} fill="#263142" />
        <line x1={0} y1={235} x2={800} y2={235} stroke="#FACC15" strokeWidth="2.5" />
        <line x1={0} y1={290} x2={800} y2={290} stroke="#F8FAFC" strokeWidth="2.8" strokeDasharray="22 18" />
        <line x1={0} y1={345} x2={800} y2={345} stroke="#F8FAFC" strokeWidth="2.8" />

        <AsphaltArrow x={130} y={102} />
        <AsphaltArrow x={660} y={102} />
        <AsphaltArrow x={130} y={158} />
        <AsphaltArrow x={660} y={158} />
        <AsphaltArrow x={130} y={262} angle={180} />
        <AsphaltArrow x={660} y={262} angle={180} />
        <AsphaltArrow x={130} y={318} angle={180} />
        <AsphaltArrow x={660} y={318} angle={180} />
      </g>
    );
  };

  const renderSixLaneHighway = () => (
    <g>
      <rect x={0} y={0} width={800} height={420} fill="#C6D1B0" />
      <rect x={0} y={30} width={800} height={30} fill="#334155" />
      <rect x={0} y={60} width={800} height={225} fill="#222C3C" />
      <line x1={0} y1={62} x2={800} y2={62} stroke="#F8FAFC" strokeWidth="3" />
      <line x1={0} y1={135} x2={800} y2={135} stroke="#F8FAFC" strokeWidth="2.8" strokeDasharray="24 20" />
      <line x1={0} y1={210} x2={800} y2={210} stroke="#F8FAFC" strokeWidth="2.8" strokeDasharray="24 20" />
      <line x1={0} y1={282} x2={800} y2={282} stroke="#FACC15" strokeWidth="3" />
      <rect x={0} y={285} width={800} height={38} fill="#64748B" />
      <rect x={0} y={291} width={800} height={26} fill="#3F6212" opacity="0.8" />
      {[80, 210, 340, 470, 600, 730].map((sx) => (
        <circle key={sx} cx={sx} cy={304} r={8} fill="#22C55E" opacity="0.85" />
      ))}
      <rect x={0} y={323} width={800} height={97} fill="#222C3C" />
      <line x1={0} y1={326} x2={800} y2={326} stroke="#FACC15" strokeWidth="2.5" />
      <AsphaltArrow x={150} y={97} />
      <AsphaltArrow x={650} y={97} />
      <AsphaltArrow x={150} y={172} />
      <AsphaltArrow x={650} y={172} />
      <AsphaltArrow x={150} y={247} />
      <AsphaltArrow x={650} y={247} />
      <AsphaltArrow x={400} y={365} angle={180} />
    </g>
  );

  const renderFourWayJunction = () => (
    <g>
      <rect x={0} y={0} width={800} height={420} fill="#CBD5B1" />
      {/* Horizontal road */}
      <rect x={0} y={130} width={800} height={160} fill="#263142" />
      {/* Vertical road */}
      <rect x={320} y={0} width={160} height={420} fill="#263142" />
      {/* Center box */}
      <rect x={320} y={130} width={160} height={160} fill="#263142" />
      {/* Center dashed lines */}
      <line x1={0} y1={210} x2={300} y2={210} stroke="#F8FAFC" strokeWidth="3" strokeDasharray="20 14" />
      <line x1={500} y1={210} x2={800} y2={210} stroke="#F8FAFC" strokeWidth="3" strokeDasharray="20 14" />
      <line x1={400} y1={0} x2={400} y2={110} stroke="#F8FAFC" strokeWidth="3" strokeDasharray="20 14" />
      <line x1={400} y1={310} x2={400} y2={420} stroke="#F8FAFC" strokeWidth="3" strokeDasharray="20 14" />
      {/* Stop lines */}
      <line x1={305} y1={134} x2={305} y2={210} stroke="#F8FAFC" strokeWidth="5" />
      <line x1={495} y1={210} x2={495} y2={286} stroke="#F8FAFC" strokeWidth="5" />
      <line x1={324} y1={305} x2={400} y2={305} stroke="#F8FAFC" strokeWidth="5" />
      <line x1={400} y1={115} x2={476} y2={115} stroke="#F8FAFC" strokeWidth="5" />
      {/* Arrows */}
      <AsphaltArrow x={130} y={170} />
      <AsphaltArrow x={670} y={250} angle={180} />
      <AsphaltArrow x={360} y={365} angle={-90} />
      <AsphaltArrow x={440} y={55} angle={90} />
      <RoadsideTrees
        positions={[
          { x: 110, y: 65 },
          { x: 690, y: 65 },
          { x: 110, y: 355 },
          { x: 690, y: 355 },
        ]}
      />
    </g>
  );

  const renderTJunction = () => (
    <g>
      <rect x={0} y={0} width={800} height={420} fill="#CBD5B1" />
      {/* Main horizontal road */}
      <rect x={0} y={115} width={800} height={170} fill="#263142" />
      {/* Side road coming from bottom */}
      <rect x={325} y={285} width={150} height={135} fill="#263142" />
      <line x1={0} y1={200} x2={800} y2={200} stroke="#F8FAFC" strokeWidth="3" strokeDasharray="22 16" />
      <line x1={400} y1={295} x2={400} y2={420} stroke="#F8FAFC" strokeWidth="3" strokeDasharray="20 14" />
      {/* Stop / give-way line at side road */}
      <line x1={328} y1={290} x2={400} y2={290} stroke="#F8FAFC" strokeWidth="5" />
      <AsphaltArrow x={140} y={158} />
      <AsphaltArrow x={660} y={158} />
      <AsphaltArrow x={140} y={242} angle={180} />
      <AsphaltArrow x={660} y={242} angle={180} />
      <AsphaltArrow x={362} y={365} angle={-90} />
      <RoadsideTrees positions={[{ x: 140, y: 55 }, { x: 650, y: 55 }, { x: 160, y: 360 }, { x: 640, y: 360 }]} />
    </g>
  );

  const renderRoundabout = () => (
    <g>
      <rect x={0} y={0} width={800} height={420} fill="#CBD5B1" />
      {/* Arms */}
      <rect x={0} y={145} width={800} height={130} fill="#263142" />
      <rect x={335} y={0} width={130} height={420} fill="#263142" />
      {/* Circular asphalt ring */}
      <circle cx={400} cy={210} r={135} fill="#263142" />
      <circle cx={400} cy={210} r={96} fill="none" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="16 14" />
      {/* Central landscaped island */}
      <circle cx={400} cy={210} r={56} fill="#94A3B8" />
      <circle cx={400} cy={210} r={48} fill="#3F7D4C" />
      <circle cx={400} cy={210} r={22} fill="#529B60" />
      {/* Yield lines */}
      <line x1={255} y1={148} x2={255} y2={210} stroke="#F8FAFC" strokeWidth="4" strokeDasharray="10 6" />
      <line x1={545} y1={210} x2={545} y2={272} stroke="#F8FAFC" strokeWidth="4" strokeDasharray="10 6" />
      {/* Clockwise Indian roundabout directional arrows */}
      <AsphaltArrow x={400} y={120} angle={0} />
      <AsphaltArrow x={490} y={210} angle={90} />
      <AsphaltArrow x={400} y={300} angle={180} />
      <AsphaltArrow x={310} y={210} angle={-90} />
    </g>
  );

  const renderSpecialZone = () => (
    <g>
      <rect x={0} y={0} width={800} height={420} fill="#CBD5B1" />
      <rect x={0} y={115} width={800} height={190} fill="#263142" />
      <line x1={0} y1={122} x2={800} y2={122} stroke="#FACC15" strokeWidth="3" />
      <line x1={0} y1={298} x2={800} y2={298} stroke="#FACC15" strokeWidth="3" />
      <line x1={0} y1={210} x2={800} y2={210} stroke="#F8FAFC" strokeWidth="3" strokeDasharray="22 16" />
      <AsphaltArrow x={120} y={165} />
      <AsphaltArrow x={680} y={255} angle={180} />
      <RoadsideTrees positions={[{ x: 60, y: 55 }, { x: 740, y: 55 }, { x: 110, y: 365 }, { x: 690, y: 365 }]} />
    </g>
  );

  const renderHillRoad = () => {
    const k = Math.PI / 250;
    const roadY = (x: number) => 210 - 82 * Math.cos((x - 40) * k);
    const roadSlopeAngle = (x: number) =>
      Math.atan(82 * k * Math.sin((x - 40) * k));

    const buildCurvePath = (offset: number) => {
      const pts: string[] = [];
      for (let x = -30; x <= 830; x += 10) {
        const rad = roadSlopeAngle(x);
        const px = x + offset * -Math.sin(rad);
        const py = roadY(x) + offset * Math.cos(rad);
        pts.push(`${pts.length === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
      }
      return pts.join(' ');
    };

    const centerPath = buildCurvePath(0);
    const cliffEdgePath = buildCurvePath(-66);
    const valleyEdgePath = buildCurvePath(66);
    const shoulderPath = buildCurvePath(73);

    const arrowSamples = [140, 290, 415, 540, 665];

    return (
      <g>
        {/* Mountain slope backdrop */}
        <rect x={0} y={0} width={800} height={420} fill="#4E5845" />
        {/* Upper mountain rock ridges */}
        <path
          d="M 0 0 L 800 0 L 800 135 Q 690 95 580 120 Q 430 62 300 118 Q 160 68 0 115 Z"
          fill="#3E4439"
        />
        {/* Deep green valley below */}
        <path
          d="M 0 300 Q 170 250 320 330 Q 490 250 660 320 Q 740 345 800 315 L 800 420 L 0 420 Z"
          fill="#243E34"
        />
        {/* Valley contour line */}
        <path
          d="M 0 355 Q 200 315 410 365 Q 610 315 800 360"
          fill="none"
          stroke="#2F5445"
          strokeWidth="3"
          strokeDasharray="10 8"
          opacity="0.7"
        />

        {/* Gravel / rock shoulder */}
        <path
          d={centerPath}
          fill="none"
          stroke="#78716C"
          strokeWidth="156"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Winding ghat asphalt road */}
        <path
          d={centerPath}
          fill="none"
          stroke="#263142"
          strokeWidth="136"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Valley-side white parapet posts & dashed safety barrier */}
        <path
          d={shoulderPath}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="5"
          strokeDasharray="12 16"
          opacity="0.9"
        />

        {/* Outer white road edge markings */}
        <path d={cliffEdgePath} fill="none" stroke="#F8FAFC" strokeWidth="2.8" />
        <path d={valleyEdgePath} fill="none" stroke="#F8FAFC" strokeWidth="2.8" />

        {/* Solid yellow no-overtaking hill centreline */}
        <path d={centerPath} fill="none" stroke="#FACC15" strokeWidth="3.5" />

        {/* Curve-aligned directional lane arrows */}
        {arrowSamples.map((ax) => {
          const rad = roadSlopeAngle(ax);
          const deg = (rad * 180) / Math.PI;
          const cy = roadY(ax);
          const nx = -Math.sin(rad);
          const ny = Math.cos(rad);
          return (
            <g key={ax}>
              <AsphaltArrow
                x={ax - 34 * nx}
                y={cy - 34 * ny}
                angle={deg}
              />
              <AsphaltArrow
                x={ax + 34 * nx}
                y={cy + 34 * ny}
                angle={deg + 180}
              />
            </g>
          );
        })}

        {/* Mountain pines & rocks */}
        <RoadsideTrees
          positions={[
            { x: 160, y: 42 },
            { x: 285, y: 78 },
            { x: 430, y: 38 },
            { x: 695, y: 55 },
            { x: 95, y: 340 },
            { x: 470, y: 345 },
            { x: 635, y: 370 },
          ]}
        />

        {/* Elevation & hazard guidance labels */}
        <text x={24} y={32} fontSize="11" fontWeight="800" fill="#FDE68A">
          ▲ UPHILL CLIMB / CLIFF SIDE
        </text>
        <text x={24} y={396} fontSize="11" fontWeight="800" fill="#A7F3D0">
          ▼ DOWNHILL BENDS / VALLEY DROP
        </text>
      </g>
    );
  };

  const renderHighwayRamp = () => (
    <g>
      <rect x={0} y={0} width={800} height={420} fill="#C6D1B0" />
      {/* Main 2-lane Eastbound expressway */}
      <rect x={0} y={115} width={800} height={165} fill="#222C3C" />
      <line x1={0} y1={120} x2={800} y2={120} stroke="#F8FAFC" strokeWidth="3" />
      <line x1={0} y1={198} x2={800} y2={198} stroke="#F8FAFC" strokeWidth="2.8" strokeDasharray="24 20" />
      <line x1={0} y1={275} x2={800} y2={275} stroke="#FACC15" strokeWidth="3" />
      {/* Entry / acceleration ramp merging from top-left */}
      <path d="M 0 35 L 250 115 L 440 115 L 440 140 L 0 95 Z" fill="#222C3C" />
      <line x1={0} y1={95} x2={250} y2={120} stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="12 10" />
      {/* Median + oncoming */}
      <rect x={0} y={280} width={800} height={35} fill="#64748B" />
      <rect x={0} y={315} width={800} height={105} fill="#222C3C" />
      <AsphaltArrow x={180} y={158} />
      <AsphaltArrow x={640} y={158} />
      <AsphaltArrow x={180} y={238} />
      <AsphaltArrow x={640} y={238} />
      <AsphaltArrow x={400} y={368} angle={180} />
    </g>
  );

  const renderWeatherOverlay = () => {
    if (road.weather === 'night') {
      return <rect x={0} y={0} width={800} height={420} fill="#020617" opacity="0.48" pointerEvents="none" />;
    }
    if (road.weather === 'rain') {
      return (
        <g pointerEvents="none" opacity="0.35">
          <rect x={0} y={0} width={800} height={420} fill="#0F172A" opacity="0.25" />
          {Array.from({ length: 24 }).map((_, i) => (
            <line
              key={i}
              x1={(i * 37) % 800}
              y1={(i * 53) % 420}
              x2={((i * 37) % 800) - 18}
              y2={((i * 53) % 420) + 32}
              stroke="#BAE6FD"
              strokeWidth="1.6"
            />
          ))}
        </g>
      );
    }
    if (road.weather === 'fog') {
      return <rect x={0} y={0} width={800} height={420} fill="#E2E8F0" opacity="0.42" pointerEvents="none" />;
    }
    return null;
  };

  return (
    <g>
      {road.type === 'two-lane' && renderTwoLane()}
      {road.type === 'four-lane-divided' && renderFourLaneDivided()}
      {road.type === 'six-lane-highway' && renderSixLaneHighway()}
      {road.type === 'four-way-junction' && renderFourWayJunction()}
      {road.type === 't-junction' && renderTJunction()}
      {road.type === 'roundabout' && renderRoundabout()}
      {road.type === 'special-zone' && renderSpecialZone()}
      {road.type === 'hill-road' && renderHillRoad()}
      {road.type === 'highway-ramp' && renderHighwayRamp()}

      {/* Render props */}
      {road.props?.map((prop, idx) => (
        <PropRenderer key={idx} prop={prop} language={language} />
      ))}

      {/* Optional weather atmosphere */}
      {renderWeatherOverlay()}

      {/* Lane labels */}
      {road.laneLabels?.map((lbl, idx) => {
        const text = t(lbl.text, language);
        const pillWidth = Math.max(96, text.length * 6.4 + 22);
        return (
          <g key={idx} transform={`translate(${lbl.x ?? 14}, ${lbl.y - 11})`}>
            <rect
              x={0}
              y={0}
              width={pillWidth}
              height={22}
              rx={6}
              fill="rgba(15, 23, 42, 0.78)"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1"
            />
            <text
              x={pillWidth / 2}
              y={14.5}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="600"
              fill="#F8FAFC"
              style={{ pointerEvents: 'none', userSelect: 'none' }}
            >
              {text}
            </text>
          </g>
        );
      })}
    </g>
  );
};
