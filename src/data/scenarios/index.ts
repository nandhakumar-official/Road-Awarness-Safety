import { ScenarioData } from '../../types/scenario';

// Module 1: Lane Discipline
import twoLaneRoad from './lane-discipline/two-lane-road.json';
import fourLaneDivided from './lane-discipline/four-lane-divided.json';
import sixLaneHighway from './lane-discipline/six-lane-highway.json';
import slowVehiclesLeft from './lane-discipline/slow-vehicles-left.json';
import overtakingRight from './lane-discipline/overtaking-right.json';
import changingLanesMsm from './lane-discipline/changing-lanes-msm.json';
import yieldTrappedLaneMerge from './lane-discipline/yield-trapped-lane-merge.json';

// Module 2: Junctions, Gates & Roundabouts
import theatreGateConstructionMerge from './junctions/theatre-gate-construction-merge.json';
import unsignalizedFourRoad from './junctions/unsignalized-four-road.json';
import signalizedJunctionTurns from './junctions/signalized-junction-turns.json';
import tJunctionUturn from './junctions/t-junction-uturn.json';
import roundaboutRules from './junctions/roundabout-rules.json';

// Module 3: Indicators, Signals & Horn
import indicatorTiming from './indicators-signals/indicator-timing.json';
import handSignalsHazard from './indicators-signals/hand-signals-hazard.json';
import hornEtiquette from './indicators-signals/horn-etiquette.json';
import fourIndicatorsJunctionMyth from './indicators-signals/four-indicators-junction-myth.json';

// Module 4: Special Zones
import schoolHospitalResidential from './special-zones/school-hospital-residential.json';
import schoolParentCrossing from './special-zones/school-parent-crossing.json';
import pedestrianSpeedBreakers from './special-zones/pedestrian-speed-breakers.json';
import railwayCrossing from './special-zones/railway-crossing.json';

// Module 5: Hill & Ghat Driving
import uphillPriority from './hill-driving/uphill-priority.json';
import lowGearHairpin from './hill-driving/low-gear-hairpin.json';
import noOvertakingSlopeReverse from './hill-driving/no-overtaking-slope-reverse.json';

// Module 6: Highways & Expressways
import highwayEntryExit from './highway-expressway/highway-entry-exit.json';
import followingDistanceOvertaking from './highway-expressway/following-distance-overtaking.json';
import breakdownTollPlaza from './highway-expressway/breakdown-toll-plaza.json';

// Module 7: Special Situations
import nightRainFog from './special-situations/night-rain-fog.json';
import emergencyWrongSide from './special-situations/emergency-wrong-side.json';
import twoWheelersTrucksAround from './special-situations/two-wheelers-trucks-around.json';
import potholesPuddlesStrays from './special-situations/potholes-puddles-strays.json';
import tyreBurstFloodedUnderpass from './special-situations/tyre-burst-flooded-underpass.json';
import twoWheelerFilteringParkedSuvs from './special-situations/two-wheeler-filtering-parked-suvs.json';

// Module 8: Road Signs & Markings
import signsMandatoryCautionaryInfo from './road-signs-markings/signs-mandatory-cautionary-info.json';
import laneLinesZebraStop from './road-signs-markings/lane-lines-zebra-stop.json';
import noEntryOneWayParking from './road-signs-markings/no-entry-one-way-parking.json';

// Module 9: Rules by Vehicle Type
import bikeVsCarRules from './vehicle-types/bike-vs-car-rules.json';
import heavyVehicleRules from './vehicle-types/heavy-vehicle-rules.json';
import bikerGroupRideSignals from './vehicle-types/biker-group-ride-signals.json';
import carDooringDutchReach from './vehicle-types/car-dooring-dutch-reach.json';
import stoppedBusBlindSpot from './vehicle-types/stopped-bus-blind-spot.json';

export const SCENARIOS: ScenarioData[] = [
  twoLaneRoad as ScenarioData,
  fourLaneDivided as ScenarioData,
  sixLaneHighway as ScenarioData,
  slowVehiclesLeft as ScenarioData,
  overtakingRight as ScenarioData,
  changingLanesMsm as ScenarioData,
  yieldTrappedLaneMerge as ScenarioData,
  theatreGateConstructionMerge as ScenarioData,
  unsignalizedFourRoad as ScenarioData,
  signalizedJunctionTurns as ScenarioData,
  tJunctionUturn as ScenarioData,
  roundaboutRules as ScenarioData,
  indicatorTiming as ScenarioData,
  handSignalsHazard as ScenarioData,
  hornEtiquette as ScenarioData,
  fourIndicatorsJunctionMyth as ScenarioData,
  schoolHospitalResidential as ScenarioData,
  schoolParentCrossing as ScenarioData,
  pedestrianSpeedBreakers as ScenarioData,
  railwayCrossing as ScenarioData,
  uphillPriority as ScenarioData,
  lowGearHairpin as ScenarioData,
  noOvertakingSlopeReverse as ScenarioData,
  highwayEntryExit as ScenarioData,
  followingDistanceOvertaking as ScenarioData,
  breakdownTollPlaza as ScenarioData,
  nightRainFog as ScenarioData,
  emergencyWrongSide as ScenarioData,
  twoWheelersTrucksAround as ScenarioData,
  potholesPuddlesStrays as ScenarioData,
  tyreBurstFloodedUnderpass as ScenarioData,
  twoWheelerFilteringParkedSuvs as ScenarioData,
  signsMandatoryCautionaryInfo as ScenarioData,
  laneLinesZebraStop as ScenarioData,
  noEntryOneWayParking as ScenarioData,
  bikeVsCarRules as ScenarioData,
  heavyVehicleRules as ScenarioData,
  bikerGroupRideSignals as ScenarioData,
  carDooringDutchReach as ScenarioData,
  stoppedBusBlindSpot as ScenarioData,
];

export function getScenarioById(id: string): ScenarioData | undefined {
  return SCENARIOS.find((s) => s.id === id);
}
