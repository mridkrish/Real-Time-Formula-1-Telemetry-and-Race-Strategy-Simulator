export type Compound = 'SOFT' | 'MEDIUM' | 'HARD' | 'INTERMEDIATE' | 'WET';
export type CameraMode = 'global' | 'chase' | 'sector';

export interface TelemetryFrame {
  timestamp: number; driverId: string; speed: number; throttle: number; brake: number;
  rpm: number; gear: number; drs: boolean; lap: number; distance: number;
}
export interface DriverLocation { driverId: string; timestamp: number; x: number; y: number; z: number; speed: number; }
export interface Driver { id: string; number: number; name: string; team: string; color: string; compound: Compound; }
export interface StrategyStint { compound: Compound; startLap: number; endLap: number; }
export interface PitStrategy { driverId: string; stints: StrategyStint[]; projectedRaceTime: number; pitLoss: number; degradation: number[]; }
export interface StrategyRequest { driverId: string; stints: StrategyStint[]; totalLaps: number; baseLapTime: number; }
export interface StrategyResponse { type: 'strategy-result'; strategy: PitStrategy; alternatives: Array<{ label: string; time: number; delta: number }>; }
