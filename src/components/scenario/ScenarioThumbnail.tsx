import React from 'react';
import { ScenarioData } from '../../types/scenario';
import { RoadCanvas } from './RoadCanvas';
import { VehicleSvg } from './VehicleSvg';
import { interpolateVehicle } from '../../utils/interpolation';

interface ScenarioThumbnailProps {
  scenario: ScenarioData;
}

export const ScenarioThumbnail: React.FC<ScenarioThumbnailProps> = ({
  scenario,
}) => {
  const previewTime = scenario.rightWay.duration * 0.45;

  return (
    <div className="relative w-full aspect-[800/420] overflow-hidden bg-slate-800">
      <svg
        viewBox="0 0 800 420"
        className="w-full h-full block"
        aria-hidden="true"
      >
        <RoadCanvas road={scenario.road} language="en" />
        {scenario.rightWay.vehicles.map((vehicle) => {
          const state = interpolateVehicle(vehicle.keyframes, previewTime);
          return (
            <VehicleSvg
              key={vehicle.id}
              type={vehicle.type}
              x={state.x}
              y={state.y}
              angle={state.angle}
              color={vehicle.color}
              indicator={state.indicator}
              braking={state.braking}
              headlight={state.headlight}
              isHero={vehicle.isHero}
            />
          );
        })}
      </svg>
    </div>
  );
};
