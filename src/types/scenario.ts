export type Language = 'en' | 'ta' | 'hi' | 'ml' | 'kn' | 'te';

export interface LocalizedText {
  en: string;
  ta: string;
  hi?: string;
  ml?: string;
  kn?: string;
  te?: string;
}

export type RoadType =
  | 'two-lane'
  | 'four-lane-divided'
  | 'six-lane-highway'
  | 'four-way-junction'
  | 't-junction'
  | 'roundabout'
  | 'special-zone'
  | 'hill-road'
  | 'highway-ramp';

export type WeatherMode = 'clear' | 'night' | 'rain' | 'fog';

export type VehicleType =
  | 'car'
  | 'suv'
  | 'truck'
  | 'auto'
  | 'bike'
  | 'bus'
  | 'ambulance'
  | 'pedestrian';

export type IndicatorState = 'none' | 'left' | 'right' | 'hazard';

export type CalloutTone = 'info' | 'good' | 'danger' | 'warn';

export interface RoadLaneLabel {
  x?: number;
  y: number;
  text: LocalizedText;
}

export type RoadPropType =
  | 'construction'
  | 'gate'
  | 'traffic-light'
  | 'zebra'
  | 'speed-breaker'
  | 'railway-gate'
  | 'sign'
  | 'toll-booth'
  | 'breakdown-triangle'
  | 'building';

export interface RoadProp {
  type: RoadPropType;
  x: number;
  y: number;
  width?: number;
  height?: number;
  rotation?: number;
  label?: LocalizedText;
  state?: 'red' | 'amber' | 'green' | 'closed' | 'open';
  signVariant?: 'stop' | 'school' | 'hospital' | 'no-horn' | 'hairpin' | 'speed-limit' | 'men-at-work' | 'keep-left';
  signText?: string;
}

export interface RoadConfig {
  type: RoadType;
  scenery?: 'city' | 'highway' | 'rural' | 'hill';
  weather?: WeatherMode;
  laneLabels?: RoadLaneLabel[];
  noOvertakingZone?: boolean;
  medianOpeningX?: number;
  props?: RoadProp[];
}

export interface VehicleKeyframe {
  time: number;
  x: number;
  y: number;
  angle?: number;
  indicator?: IndicatorState;
  braking?: boolean;
  headlight?: 'off' | 'low' | 'high';
}

export interface ScenarioVehicle {
  id: string;
  type: VehicleType;
  color?: string;
  label?: LocalizedText;
  isHero?: boolean;
  keyframes: VehicleKeyframe[];
}

export interface SceneCallout {
  x: number;
  y: number;
  text: LocalizedText;
  tone?: CalloutTone;
}

export interface AnimationStep {
  id: string;
  startTime: number;
  endTime: number;
  caption: LocalizedText;
  callout?: SceneCallout;
}

export interface OutcomeAnimation {
  duration: number;
  summary: LocalizedText;
  vehicles: ScenarioVehicle[];
  steps: AnimationStep[];
}

export interface QuizQuestion {
  id: string;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface ScenarioData {
  id: string;
  moduleId: string;
  order: number;
  title: LocalizedText;
  category: LocalizedText;
  estimatedMinutes: number;
  rule: LocalizedText;
  road: RoadConfig;
  rightWay: OutcomeAnimation;
  wrongWay: OutcomeAnimation;
  quiz: QuizQuestion[];
}

export interface CourseModuleMeta {
  id: string;
  order: number;
  title: LocalizedText;
  description: LocalizedText;
  plannedTopics: LocalizedText[];
  iconName: string;
  status: 'available' | 'coming-soon';
}

export interface LessonProgress {
  completed: boolean;
  quizScore: number;
  totalQuestions: number;
  completedAt?: string;
}

export type CourseProgressMap = Record<string, LessonProgress>;
