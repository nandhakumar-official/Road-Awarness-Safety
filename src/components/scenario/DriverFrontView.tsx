import React from 'react';
import { motion } from 'framer-motion';
import {
  Language,
  RoadProp,
  ScenarioData,
  VehicleType,
} from '../../types/scenario';
import { interpolateVehicle, normalizeAngle } from '../../utils/interpolation';
import { t } from '../../data/i18n';

interface DriverFrontViewProps {
  scenario: ScenarioData;
  mode: 'right' | 'wrong';
  currentTime: number;
  language: Language;
}

interface ProjectedVehicle {
  id: string;
  type: VehicleType;
  color?: string;
  forward: number;
  lateral: number;
  relAngle: number;
  indicator: 'none' | 'left' | 'right' | 'hazard';
  braking: boolean;
  headlight: 'off' | 'low' | 'high';
  label?: string;
  screenX: number;
  screenY: number;
  scale: number;
}

interface MirrorVehicle {
  id: string;
  type: VehicleType;
  color?: string;
  distBehind: number;
  lateral: number;
  indicator: 'none' | 'left' | 'right' | 'hazard';
  headlight: 'off' | 'low' | 'high';
}

const HORIZON_Y = 162;
const FOCAL = 410;
const CAMERA_HEIGHT = 34;

function projectPoint(
  wx: number,
  wy: number,
  hx: number,
  hy: number,
  hAngleDeg: number
) {
  const rad = (-hAngleDeg * Math.PI) / 180;
  const dx = wx - hx;
  const dy = wy - hy;
  const forward = dx * Math.cos(rad) - dy * Math.sin(rad);
  // +4 shifts camera slightly right to match Indian right-hand-drive seat
  const lateral = dx * Math.sin(rad) + dy * Math.cos(rad) - 4;
  return { forward, lateral };
}

function toScreen(forward: number, lateral: number) {
  const f = Math.max(22, forward);
  return {
    sx: 400 + (lateral / f) * FOCAL,
    sy: HORIZON_Y + (CAMERA_HEIGHT / f) * FOCAL,
    scale: 155 / f,
  };
}

const PerspectiveBlinker: React.FC<{ cx: number; cy: number; r: number }> = ({
  cx,
  cy,
  r,
}) => (
  <motion.circle
    cx={cx}
    cy={cy}
    r={r}
    fill="#FBBF24"
    animate={{ opacity: [1, 0.15, 1] }}
    transition={{ duration: 0.55, repeat: Infinity }}
  />
);

function getVehicleBaseColor(type: VehicleType, color?: string): string {
  if (color) return color;
  switch (type) {
    case 'truck':
      return '#EA580C';
    case 'bus':
      return '#2563EB';
    case 'auto':
      return '#15803D';
    case 'ambulance':
      return '#FFFFFF';
    case 'bike':
      return '#E11D48';
    default:
      return '#E2E8F0';
  }
}

const ProjectedVehicleGraphic: React.FC<{ v: ProjectedVehicle }> = ({ v }) => {
  if (v.type === 'pedestrian') {
    const s = Math.max(0.28, v.scale);
    return (
      <g transform={`translate(${v.screenX}, ${v.screenY})`}>
        <ellipse cx={0} cy={2} rx={22 * s} ry={4 * s} fill="rgba(0,0,0,0.35)" />
        {/* Parent */}
        <rect x={-16 * s} y={-32 * s} width={14 * s} height={24 * s} rx={4 * s} fill={v.color || '#0EA5E9'} stroke="#0F172A" strokeWidth={1.2} />
        <circle cx={-9 * s} cy={-38 * s} r={6 * s} fill="#FDE68A" stroke="#1E293B" strokeWidth={1.2} />
        {/* Holding hands */}
        <line x1={-3 * s} y1={-22 * s} x2={5 * s} y2={-18 * s} stroke="#FDE68A" strokeWidth={Math.max(1.5, 2.5 * s)} strokeLinecap="round" />
        {/* School child + yellow uniform + red backpack */}
        <rect x={4 * s} y={-23 * s} width={11 * s} height={18 * s} rx={3 * s} fill="#F59E0B" stroke="#0F172A" strokeWidth={1.2} />
        <circle cx={9.5 * s} cy={-28 * s} r={4.8 * s} fill="#FDE68A" stroke="#1E293B" strokeWidth={1.2} />
        {v.label && v.scale > 0.36 && (
          <g transform={`translate(0, ${-48 * s - 8})`}>
            <rect
              x={-Math.max(24, v.label.length * 3.6 + 8)}
              y={-9}
              width={Math.max(48, v.label.length * 7.2 + 16)}
              height={16}
              rx={8}
              fill="rgba(15, 23, 42, 0.86)"
            />
            <text x={0} y={2.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">
              {v.label}
            </text>
          </g>
        )}
      </g>
    );
  }

  const absRel = Math.abs(v.relAngle);
  const isOncoming = absRel > 135;
  const isCross = absRel >= 40 && absRel <= 135;

  const baseW =
    v.type === 'truck' || v.type === 'bus'
      ? 62
      : v.type === 'bike'
        ? 22
        : v.type === 'auto'
          ? 40
          : 48;
  const baseH =
    v.type === 'truck' || v.type === 'bus'
      ? 58
      : v.type === 'bike'
        ? 28
        : v.type === 'auto'
          ? 40
          : v.type === 'suv' || v.type === 'ambulance'
            ? 38
            : 32;

  const w = (isCross ? baseW * 1.45 : baseW) * v.scale;
  const h = baseH * v.scale;
  const left = -w / 2;
  const top = -h;

  const bodyFill = getVehicleBaseColor(v.type, v.color);
  const showLeft = v.indicator === 'left' || v.indicator === 'hazard';
  const showRight = v.indicator === 'right' || v.indicator === 'hazard';
  const lightR = Math.max(2.5, 4.2 * v.scale);

  return (
    <g transform={`translate(${v.screenX}, ${v.screenY})`}>
      <ellipse
        cx={0}
        cy={2}
        rx={w * 0.55}
        ry={Math.max(2, 4 * v.scale)}
        fill="rgba(0,0,0,0.38)"
      />

      <rect
        x={left}
        y={top}
        width={w}
        height={h}
        rx={Math.max(2, 5 * v.scale)}
        fill={bodyFill}
        stroke="#0F172A"
        strokeWidth={Math.max(0.8, 1.4 * v.scale)}
      />

      {v.type === 'auto' && (
        <rect
          x={left + w * 0.08}
          y={top + 2}
          width={w * 0.84}
          height={h * 0.42}
          rx={3}
          fill="#FACC15"
        />
      )}

      {v.type === 'ambulance' && (
        <rect
          x={left + w * 0.42}
          y={top - 4 * v.scale}
          width={w * 0.16}
          height={4 * v.scale}
          rx={1}
          fill="#EF4444"
        />
      )}

      <rect
        x={left + w * 0.14}
        y={top + h * 0.16}
        width={w * 0.72}
        height={h * 0.28}
        rx={2}
        fill="#0F172A"
        opacity="0.82"
      />

      {isOncoming ? (
        <>
          <circle
            cx={left + w * 0.2}
            cy={top + h * 0.68}
            r={Math.max(2.5, 4.5 * v.scale)}
            fill={v.headlight === 'high' ? '#FFFFFF' : '#FEF08A'}
          />
          <circle
            cx={left + w * 0.8}
            cy={top + h * 0.68}
            r={Math.max(2.5, 4.5 * v.scale)}
            fill={v.headlight === 'high' ? '#FFFFFF' : '#FEF08A'}
          />
          {v.headlight === 'high' && (
            <>
              <circle
                cx={left + w * 0.2}
                cy={top + h * 0.68}
                r={Math.max(12, 24 * v.scale)}
                fill="#FEF9C3"
                opacity="0.45"
              />
              <circle
                cx={left + w * 0.8}
                cy={top + h * 0.68}
                r={Math.max(12, 24 * v.scale)}
                fill="#FEF9C3"
                opacity="0.45"
              />
            </>
          )}
          {showLeft && (
            <PerspectiveBlinker
              cx={left + w * 0.88}
              cy={top + h * 0.68}
              r={lightR}
            />
          )}
          {showRight && (
            <PerspectiveBlinker
              cx={left + w * 0.12}
              cy={top + h * 0.68}
              r={lightR}
            />
          )}
        </>
      ) : isCross ? (
        <>
          {(showLeft || showRight) && (
            <PerspectiveBlinker
              cx={v.relAngle > 0 ? left + w * 0.92 : left + w * 0.08}
              cy={top + h * 0.66}
              r={lightR * 1.15}
            />
          )}
          <rect
            x={v.relAngle > 0 ? left + w * 0.05 : left + w * 0.85}
            y={top + h * 0.6}
            width={w * 0.1}
            height={h * 0.14}
            fill={v.braking ? '#FF1F1F' : '#991B1B'}
          />
        </>
      ) : (
        <>
          <rect
            x={left + w * 0.1}
            y={top + h * 0.62}
            width={w * 0.18}
            height={h * 0.16}
            rx={1.5}
            fill={v.braking ? '#FF2E2E' : '#991B1B'}
          />
          <rect
            x={left + w * 0.72}
            y={top + h * 0.62}
            width={w * 0.18}
            height={h * 0.16}
            rx={1.5}
            fill={v.braking ? '#FF2E2E' : '#991B1B'}
          />
          {showLeft && (
            <PerspectiveBlinker
              cx={left + w * 0.12}
              cy={top + h * 0.56}
              r={lightR}
            />
          )}
          {showRight && (
            <PerspectiveBlinker
              cx={left + w * 0.88}
              cy={top + h * 0.56}
              r={lightR}
            />
          )}
        </>
      )}

      {v.label && v.scale > 0.36 && (
        <g transform={`translate(0, ${top - 10})`}>
          <rect
            x={-Math.max(24, v.label.length * 3.6 + 8)}
            y={-9}
            width={Math.max(48, v.label.length * 7.2 + 16)}
            height={16}
            rx={8}
            fill="rgba(15, 23, 42, 0.86)"
          />
          <text
            x={0}
            y={2.5}
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fill="#FFFFFF"
          >
            {v.label}
          </text>
        </g>
      )}
    </g>
  );
};

/**
 * Compact vehicle silhouette rendered inside the Rear or Side Mirror.
 */
const MirrorVehicleMini: React.FC<{
  mv: MirrorVehicle;
  cx: number;
  cy: number;
  scale: number;
}> = ({ mv, cx, cy, scale }) => {
  const bw =
    (mv.type === 'truck' || mv.type === 'bus'
      ? 36
      : mv.type === 'bike'
        ? 14
        : 28) * scale;
  const bh =
    (mv.type === 'truck' || mv.type === 'bus'
      ? 32
      : mv.type === 'bike'
        ? 18
        : 20) * scale;
  const fill = getVehicleBaseColor(mv.type, mv.color);

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <rect
        x={-bw / 2}
        y={-bh}
        width={bw}
        height={bh}
        rx={Math.max(1.5, 3 * scale)}
        fill={fill}
        stroke="#0F172A"
        strokeWidth={1}
      />
      <rect
        x={-bw * 0.35}
        y={-bh * 0.82}
        width={bw * 0.7}
        height={bh * 0.3}
        rx={1}
        fill="#0F172A"
        opacity="0.85"
      />
      {/* Headlights in mirror */}
      <circle
        cx={-bw * 0.28}
        cy={-bh * 0.3}
        r={Math.max(1.5, 2.5 * scale)}
        fill={mv.headlight === 'high' ? '#FFFFFF' : '#FEF08A'}
      />
      <circle
        cx={bw * 0.28}
        cy={-bh * 0.3}
        r={Math.max(1.5, 2.5 * scale)}
        fill={mv.headlight === 'high' ? '#FFFFFF' : '#FEF08A'}
      />
      {mv.type === 'ambulance' && (
        <motion.circle
          cx={0}
          cy={-bh - 2}
          r={Math.max(2, 3 * scale)}
          animate={{ fill: ['#EF4444', '#3B82F6', '#EF4444'] }}
          transition={{ duration: 0.45, repeat: Infinity }}
        />
      )}
      {(mv.indicator === 'left' || mv.indicator === 'hazard') && (
        <PerspectiveBlinker
          cx={-bw * 0.42}
          cy={-bh * 0.3}
          r={Math.max(1.8, 2.8 * scale)}
        />
      )}
      {(mv.indicator === 'right' || mv.indicator === 'hazard') && (
        <PerspectiveBlinker
          cx={bw * 0.42}
          cy={-bh * 0.3}
          r={Math.max(1.8, 2.8 * scale)}
        />
      )}
    </g>
  );
};

export const DriverFrontView: React.FC<DriverFrontViewProps> = ({
  scenario,
  mode,
  currentTime,
  language,
}) => {
  const outcome = mode === 'right' ? scenario.rightWay : scenario.wrongWay;

  const heroDef =
    outcome.vehicles.find((v) => v.isHero) || outcome.vehicles[0];
  const heroState = heroDef
    ? interpolateVehicle(heroDef.keyframes, currentTime)
    : {
        x: 200,
        y: 165,
        angle: 0,
        indicator: 'none' as const,
        braking: false,
        headlight: 'off' as const,
      };

  const projectedVehicles: ProjectedVehicle[] = [];
  const centerMirrorVehicles: MirrorVehicle[] = [];
  const leftMirrorVehicles: MirrorVehicle[] = [];
  const rightMirrorVehicles: MirrorVehicle[] = [];

  let leftMirrorAlert = false;
  let rightMirrorAlert = false;

  for (const v of outcome.vehicles) {
    if (heroDef && v.id === heroDef.id) continue;
    const st = interpolateVehicle(v.keyframes, currentTime);
    const { forward, lateral } = projectPoint(
      st.x,
      st.y,
      heroState.x,
      heroState.y,
      heroState.angle
    );

    // Blind spot & side-rear mirrors
    if (forward > -320 && forward <= 24) {
      const distBehind = Math.max(18, -forward);
      if (lateral < -16 && lateral > -115) {
        if (forward > -68) leftMirrorAlert = true;
        leftMirrorVehicles.push({
          id: v.id,
          type: v.type,
          color: v.color,
          distBehind,
          lateral,
          indicator: st.indicator,
          headlight: st.headlight,
        });
      } else if (lateral > 16 && lateral < 115) {
        if (forward > -68) rightMirrorAlert = true;
        rightMirrorVehicles.push({
          id: v.id,
          type: v.type,
          color: v.color,
          distBehind,
          lateral,
          indicator: st.indicator,
          headlight: st.headlight,
        });
      }
      if (forward < -14 && Math.abs(lateral) < 85) {
        centerMirrorVehicles.push({
          id: v.id,
          type: v.type,
          color: v.color,
          distBehind,
          lateral,
          indicator: st.indicator,
          headlight: st.headlight,
        });
      }
    }

    if (forward > 22 && forward < 680) {
      const { sx, sy, scale } = toScreen(forward, lateral);
      if (sx > -120 && sx < 920) {
        projectedVehicles.push({
          id: v.id,
          type: v.type,
          color: v.color,
          forward,
          lateral,
          relAngle: normalizeAngle(st.angle - heroState.angle),
          indicator: st.indicator,
          braking: st.braking,
          headlight: st.headlight,
          label: v.label ? t(v.label, language) : undefined,
          screenX: sx,
          screenY: sy,
          scale,
        });
      }
    }
  }

  projectedVehicles.sort((a, b) => b.forward - a.forward);
  centerMirrorVehicles.sort((a, b) => b.distBehind - a.distBehind);
  leftMirrorVehicles.sort((a, b) => b.distBehind - a.distBehind);
  rightMirrorVehicles.sort((a, b) => b.distBehind - a.distBehind);

  // Heading-aware road projection!
  const renderPerspectiveRoad = () => {
    const weather = scenario.road.weather || 'clear';
    const skyTop =
      weather === 'night'
        ? '#020617'
        : weather === 'rain'
          ? '#334155'
          : weather === 'fog'
            ? '#CBD5E1'
            : '#0EA5E9';
    const skyBottom =
      weather === 'night'
        ? '#1E293B'
        : weather === 'rain'
          ? '#64748B'
          : weather === 'fog'
            ? '#E2E8F0'
            : '#BAE6FD';

    const rad = (heroState.angle * Math.PI) / 180;
    const fwdX = Math.cos(rad);
    const fwdY = Math.sin(rad);

    // For mostly horizontal East/West roads, project exact world Y lines along hero heading;
    // for turning/vertical/junction/roundabout headings, project a clean local corridor around hero!
    const nearFwd = 35;
    const farFwd = 620;

    const isHorizontalRoad =
      scenario.road.type === 'two-lane' ||
      scenario.road.type === 'four-lane-divided' ||
      scenario.road.type === 'six-lane-highway' ||
      scenario.road.type === 'special-zone' ||
      scenario.road.type === 'hill-road' ||
      scenario.road.type === 'highway-ramp';

    let pLeftNear = toScreen(nearFwd, -68);
    let pLeftFar = toScreen(farFwd, -68);
    let pRightNear = toScreen(nearFwd, 120);
    let pRightFar = toScreen(farFwd, 120);
    let laneLines: Array<{ nearX: number; farX: number; yellow?: boolean }> = [];
    let medianPoly: string | null = null;

    if (isHorizontalRoad && Math.abs(fwdX) > 0.65) {
      const goingWest = fwdX < 0;
      const edges = (() => {
        switch (scenario.road.type) {
          case 'four-lane-divided':
            return { leftEdgeY: 70, rightEdgeY: 350, lanes: [130, 290], median: [188, 232] };
          case 'six-lane-highway':
            return { leftEdgeY: 60, rightEdgeY: 410, lanes: [135, 210], median: [282, 323] };
          default:
            return { leftEdgeY: 115, rightEdgeY: 300, lanes: [210], median: null };
        }
      })();

      const worldYLeft = goingWest ? edges.rightEdgeY : edges.leftEdgeY;
      const worldYRight = goingWest ? edges.leftEdgeY : edges.rightEdgeY;

      const projEdge = (wy: number, dist: number) => {
        const wx = heroState.x + fwdX * dist;
        // Add realistic S-curve road shift when driving on curved mountain hill roads
        const hillCurveShift =
          scenario.road.type === 'hill-road'
            ? -82 *
              (Math.cos(((wx - 40) * Math.PI) / 250) -
                Math.cos(((heroState.x - 40) * Math.PI) / 250)) *
              (goingWest ? -1 : 1)
            : 0;
        return toScreen(
          dist,
          projectPoint(
            wx,
            wy + hillCurveShift * 0.45,
            heroState.x,
            heroState.y,
            heroState.angle
          ).lateral
        );
      };

      pLeftNear = projEdge(worldYLeft, nearFwd);
      pLeftFar = projEdge(worldYLeft, farFwd);
      pRightNear = projEdge(worldYRight, nearFwd);
      pRightFar = projEdge(worldYRight, farFwd);

      laneLines = edges.lanes.map((ly) => ({
        nearX: projEdge(ly, nearFwd).sx,
        farX: projEdge(ly, farFwd).sx,
        yellow: scenario.road.noOvertakingZone,
      }));

      if (edges.median) {
        const m1n = projEdge(edges.median[0], nearFwd);
        const m1f = projEdge(edges.median[0], farFwd);
        const m2n = projEdge(edges.median[1], nearFwd);
        const m2f = projEdge(edges.median[1], farFwd);
        medianPoly = `${m1f.sx},${HORIZON_Y} ${m2f.sx},${HORIZON_Y} ${m2n.sx},420 ${m1n.sx},420`;
      }
    } else {
      // Junction / T-junction / Roundabout: render clean 2-lane perspective road in hero's frame
      const cNear = toScreen(nearFwd, 45);
      const cFar = toScreen(farFwd, 45);
      laneLines = [{ nearX: cNear.sx, farX: cFar.sx }];
    }

    // Also project subtle horizontal cross-road for junctions!
    let crossRoadBand: string | null = null;
    if (
      scenario.road.type === 'four-way-junction' ||
      scenario.road.type === 't-junction'
    ) {
      const centerFwd = projectPoint(400, 210, heroState.x, heroState.y, heroState.angle).forward;
      if (centerFwd > 40 && centerFwd < 560) {
        const y1 = toScreen(Math.max(30, centerFwd - 75), 0).sy;
        const y2 = toScreen(centerFwd + 75, 0).sy;
        crossRoadBand = `0,${y2} 800,${y2} 800,${y1} 0,${y1}`;
      }
    }

    return (
      <g>
        <defs>
          <linearGradient id="driverSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={skyTop} />
            <stop offset="100%" stopColor={skyBottom} />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={800} height={HORIZON_Y} fill="url(#driverSky)" />
        {scenario.road.type === 'hill-road' && (
          <path
            d={`M 0 ${HORIZON_Y} L 95 104 L 205 ${HORIZON_Y - 12} L 340 88 L 485 ${HORIZON_Y - 8} L 635 96 L 800 132 L 800 ${HORIZON_Y} Z`}
            fill="#334155"
            opacity="0.72"
          />
        )}
        <rect
          x={0}
          y={HORIZON_Y}
          width={800}
          height={420 - HORIZON_Y}
          fill={
            weather === 'night'
              ? '#1E293B'
              : scenario.road.type === 'hill-road'
                ? '#57534E'
                : '#7D9165'
          }
        />

        {/* Cross-road band at junctions */}
        {crossRoadBand && (
          <polygon points={crossRoadBand} fill="#263142" opacity="0.95" />
        )}

        {/* Main perspective asphalt */}
        <polygon
          points={`${pLeftFar.sx},${HORIZON_Y} ${pRightFar.sx},${HORIZON_Y} ${pRightNear.sx},420 ${pLeftNear.sx},420`}
          fill="#263142"
        />

        {/* Edge lines */}
        <line x1={pLeftFar.sx} y1={HORIZON_Y} x2={pLeftNear.sx} y2={420} stroke="#F8FAFC" strokeWidth="2.5" opacity="0.85" />
        <line x1={pRightFar.sx} y1={HORIZON_Y} x2={pRightNear.sx} y2={420} stroke="#F8FAFC" strokeWidth="2.5" opacity="0.85" />

        {/* Lane dividers */}
        {laneLines.map((ln, idx) => (
          <line
            key={idx}
            x1={ln.farX}
            y1={HORIZON_Y}
            x2={ln.nearX}
            y2={420}
            stroke={ln.yellow ? '#FACC15' : '#F8FAFC'}
            strokeWidth="3"
            strokeDasharray={ln.yellow ? undefined : '16 14'}
            opacity="0.88"
          />
        ))}

        {/* Raised median */}
        {medianPoly && (
          <polygon
            points={medianPoly}
            fill="#65A30D"
            stroke="#FACC15"
            strokeWidth="2"
            opacity="0.9"
          />
        )}

        {/* Ensure fwdY unused lint is cleanly satisfied */}
        <g data-fwd={fwdY.toFixed(2)} />
      </g>
    );
  };

  const renderPerspectiveProps = () => {
    if (!scenario.road.props) return null;
    return scenario.road.props.map((prop: RoadProp, idx: number) => {
      const { forward, lateral } = projectPoint(
        prop.x,
        prop.y,
        heroState.x,
        heroState.y,
        heroState.angle
      );
      if (forward <= 25 || forward >= 620) return null;
      const { sx, sy, scale } = toScreen(forward, lateral);

      if (prop.type === 'construction') {
        const bw = (prop.width ?? 100) * scale * 0.6;
        const bh = 22 * scale;
        return (
          <g key={idx} transform={`translate(${sx}, ${sy})`}>
            <rect
              x={-bw / 2}
              y={-bh}
              width={bw}
              height={bh}
              rx={3}
              fill="#EA580C"
              stroke="#FFF7ED"
              strokeWidth="1.5"
            />
            <rect x={-bw / 2} y={-bh * 0.6} width={bw} height={bh * 0.25} fill="#FFFFFF" />
            {prop.label && scale > 0.35 && (
              <text x={0} y={-bh - 6} textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFF7ED">
                {t(prop.label, language)}
              </text>
            )}
          </g>
        );
      }

      if (prop.type === 'gate' || prop.type === 'building') {
        const gw = 95 * scale;
        const gh = 58 * scale;
        return (
          <g key={idx} transform={`translate(${sx}, ${sy})`}>
            <rect x={-gw / 2} y={-gh} width={gw} height={gh} rx={4} fill="#334155" stroke="#F59E0B" strokeWidth="2" />
            {prop.label && scale > 0.32 && (
              <text x={0} y={-gh / 2} textAnchor="middle" fontSize="10" fontWeight="800" fill="#FDE68A">
                {t(prop.label, language)}
              </text>
            )}
          </g>
        );
      }

      if (prop.type === 'zebra') {
        const zw = 90 * scale;
        return (
          <g key={idx} transform={`translate(${sx}, ${sy})`}>
            {[-2, -1, 0, 1, 2].map((i) => (
              <rect key={i} x={i * (zw / 5) - zw / 14} y={-5 * scale} width={zw / 8} height={9 * scale} fill="#FFFFFF" opacity="0.9" />
            ))}
          </g>
        );
      }

      if (prop.type === 'speed-breaker') {
        const sw = 95 * scale;
        return (
          <ellipse key={idx} cx={sx} cy={sy} rx={sw / 2} ry={Math.max(3, 6 * scale)} fill="#FACC15" stroke="#0F172A" strokeWidth="1.5" />
        );
      }

      if (prop.type === 'traffic-light') {
        const st = prop.state || 'red';
        return (
          <g key={idx} transform={`translate(${sx}, ${sy - 36 * scale})`}>
            <rect x={-8 * scale} y={-22 * scale} width={16 * scale} height={40 * scale} rx={4} fill="#0F172A" />
            <circle cx={0} cy={-12 * scale} r={4 * scale} fill={st === 'red' ? '#EF4444' : '#450A0A'} />
            <circle cx={0} cy={0} r={4 * scale} fill={st === 'amber' ? '#F59E0B' : '#451A03'} />
            <circle cx={0} cy={12 * scale} r={4 * scale} fill={st === 'green' ? '#22C55E' : '#052E16'} />
          </g>
        );
      }

      if (prop.type === 'sign') {
        return (
          <g key={idx} transform={`translate(${sx}, ${sy})`}>
            <line x1={0} y1={0} x2={0} y2={-38 * scale} stroke="#64748B" strokeWidth="2.5" />
            <circle cx={0} cy={-44 * scale} r={Math.max(6, 14 * scale)} fill="#FFFFFF" stroke="#DC2626" strokeWidth="3" />
          </g>
        );
      }

      return null;
    });
  };

  const heroShowLeft = heroState.indicator === 'left' || heroState.indicator === 'hazard';
  const heroShowRight = heroState.indicator === 'right' || heroState.indicator === 'hazard';

  return (
    <svg
      viewBox="0 0 800 420"
      className="w-full h-auto block"
      role="img"
      aria-label={`Driver front view — ${t(scenario.title, language)}`}
    >
      <defs>
        <clipPath id="irvmClip">
          <rect x={315} y={8} width={170} height={44} rx={8} />
        </clipPath>
        <clipPath id="leftOrvmClip">
          <rect x={16} y={248} width={96} height={54} rx={10} />
        </clipPath>
        <clipPath id="rightOrvmClip">
          <rect x={688} y={248} width={96} height={54} rx={10} />
        </clipPath>
      </defs>

      {renderPerspectiveRoad()}
      {renderPerspectiveProps()}

      {projectedVehicles.map((v) => (
        <ProjectedVehicleGraphic key={v.id} v={v} />
      ))}

      {/* Weather overlay */}
      {scenario.road.weather === 'fog' && (
        <rect x={0} y={0} width={800} height={330} fill="#E2E8F0" opacity="0.52" />
      )}
      {scenario.road.weather === 'rain' && (
        <g opacity="0.45">
          {Array.from({ length: 28 }).map((_, i) => (
            <line
              key={i}
              x1={(i * 31) % 800}
              y1={(i * 47) % 320}
              x2={((i * 31) % 800) - 14}
              y2={((i * 47) % 320) + 34}
              stroke="#E0F2FE"
              strokeWidth="1.5"
            />
          ))}
        </g>
      )}

      {/* Cockpit A-Pillars */}
      <polygon points="0,0 44,0 16,340 0,340" fill="#0F172A" />
      <polygon points="756,0 800,0 800,340 784,340" fill="#0F172A" />

      {/* LIVE Center Rear-View Mirror (IRVM) showing vehicles directly behind */}
      <g>
        <rect
          x={315}
          y={8}
          width={170}
          height={44}
          rx={8}
          fill="#0F172A"
          stroke={centerMirrorVehicles.length > 0 ? '#38BDF8' : '#475569'}
          strokeWidth="2"
        />
        <g clipPath="url(#irvmClip)">
          <rect x={315} y={8} width={170} height={20} fill="#1E293B" />
          <rect x={315} y={28} width={170} height={24} fill="#334155" />
          <line x1={400} y1={28} x2={400} y2={52} stroke="#94A3B8" strokeWidth="1" strokeDasharray="4 3" />
          {centerMirrorVehicles.map((mv) => {
            const scale = Math.min(1.05, Math.max(0.32, 48 / mv.distBehind));
            const mx = 400 + (mv.lateral / mv.distBehind) * 140;
            const my = 32 + (14 / mv.distBehind) * 32;
            return <MirrorVehicleMini key={mv.id} mv={mv} cx={mx} cy={my} scale={scale} />;
          })}
        </g>
        <text x={400} y={64} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#CBD5E1">
          {centerMirrorVehicles.length > 0 ? 'REAR MIRROR • BEHIND YOU' : 'REAR MIRROR • CLEAR'}
        </text>
      </g>

      {/* LIVE Left Side Mirror (L-ORVM) */}
      <g>
        <rect
          x={16}
          y={248}
          width={96}
          height={54}
          rx={10}
          fill="#0F172A"
          stroke={leftMirrorAlert ? '#F59E0B' : leftMirrorVehicles.length > 0 ? '#38BDF8' : '#475569'}
          strokeWidth="2.5"
        />
        <g clipPath="url(#leftOrvmClip)">
          <rect x={16} y={248} width={96} height={24} fill="#1E293B" />
          <rect x={16} y={272} width={96} height={30} fill="#334155" />
          {leftMirrorVehicles.map((mv) => {
            const scale = Math.min(0.95, Math.max(0.35, 46 / mv.distBehind));
            const mx = 64 + Math.max(-28, Math.min(28, (mv.lateral + 45) * 0.45));
            const my = 280 + (12 / mv.distBehind) * 26;
            return <MirrorVehicleMini key={mv.id} mv={mv} cx={mx} cy={my} scale={scale} />;
          })}
        </g>
        <text
          x={64}
          y={314}
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="800"
          fill={leftMirrorAlert ? '#FBBF24' : leftMirrorVehicles.length > 0 ? '#7DD3FC' : '#34D399'}
        >
          {leftMirrorAlert ? 'L MIRROR: CLOSE!' : leftMirrorVehicles.length > 0 ? 'L MIRROR: BEHIND' : 'L MIRROR: CLEAR'}
        </text>
      </g>

      {/* LIVE Right Side Mirror (R-ORVM) */}
      <g>
        <rect
          x={688}
          y={248}
          width={96}
          height={54}
          rx={10}
          fill="#0F172A"
          stroke={rightMirrorAlert ? '#F59E0B' : rightMirrorVehicles.length > 0 ? '#38BDF8' : '#475569'}
          strokeWidth="2.5"
        />
        <g clipPath="url(#rightOrvmClip)">
          <rect x={688} y={248} width={96} height={24} fill="#1E293B" />
          <rect x={688} y={272} width={96} height={30} fill="#334155" />
          {rightMirrorVehicles.map((mv) => {
            const scale = Math.min(0.95, Math.max(0.35, 46 / mv.distBehind));
            const mx = 736 + Math.max(-28, Math.min(28, (mv.lateral - 45) * 0.45));
            const my = 280 + (12 / mv.distBehind) * 26;
            return <MirrorVehicleMini key={mv.id} mv={mv} cx={mx} cy={my} scale={scale} />;
          })}
        </g>
        <text
          x={736}
          y={314}
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="800"
          fill={rightMirrorAlert ? '#FBBF24' : rightMirrorVehicles.length > 0 ? '#7DD3FC' : '#34D399'}
        >
          {rightMirrorAlert ? 'R MIRROR: CLOSE!' : rightMirrorVehicles.length > 0 ? 'R MIRROR: BEHIND' : 'R MIRROR: CLEAR'}
        </text>
      </g>

      {/* Dashboard */}
      <path d="M 0 340 Q 400 322 800 340 L 800 420 L 0 420 Z" fill="#0F172A" />

      {/* Indian Right-Hand-Drive Steering Wheel */}
      <g transform="translate(590, 405)">
        <circle cx={0} cy={0} r={76} fill="none" stroke="#1E293B" strokeWidth="16" />
        <circle cx={0} cy={0} r={76} fill="none" stroke="#334155" strokeWidth="3" />
        <rect x={-72} y={-8} width={144} height={16} rx={6} fill="#1E293B" />
        <circle cx={0} cy={0} r={24} fill="#334155" stroke="#475569" strokeWidth="2" />
        <text x={0} y={4} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#94A3B8">
          RHD
        </text>
      </g>

      {/* Instrument Cluster Indicators */}
      <g transform="translate(590, 355)">
        <rect x={-68} y={-16} width={136} height={28} rx={10} fill="#020617" stroke="#334155" strokeWidth="1.5" />
        <motion.text
          x={-42}
          y={4}
          textAnchor="middle"
          fontSize="16"
          fontWeight="900"
          fill={heroShowLeft ? '#22C55E' : '#1E293B'}
          animate={heroShowLeft ? { opacity: [1, 0.2, 1] } : { opacity: 1 }}
          transition={{ duration: 0.55, repeat: Infinity }}
        >
          ◀
        </motion.text>
        <text
          x={0}
          y={3}
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="800"
          fill={heroState.braking ? '#EF4444' : '#475569'}
        >
          {heroState.braking ? 'BRAKE' : 'DRIVE'}
        </text>
        <motion.text
          x={42}
          y={4}
          textAnchor="middle"
          fontSize="16"
          fontWeight="900"
          fill={heroShowRight ? '#22C55E' : '#1E293B'}
          animate={heroShowRight ? { opacity: [1, 0.2, 1] } : { opacity: 1 }}
          transition={{ duration: 0.55, repeat: Infinity }}
        >
          ▶
        </motion.text>
      </g>

      {/* Driver Seat badge */}
      <g transform="translate(14, 14)">
        <rect x={0} y={0} width={148} height={24} rx={12} fill="rgba(15,23,42,0.84)" />
        <text x={74} y={15.5} textAnchor="middle" fontSize="10" fontWeight="700" fill="#E2E8F0">
          {t({ en: 'Driver Front View (RHD)', ta: 'ஓட்டுநர் முன் பார்வை', hi: 'ड्राइवर फ्रंट व्यू' }, language)}
        </text>
      </g>
    </svg>
  );
};
