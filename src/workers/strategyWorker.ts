/// <reference lib="webworker" />
import type { Compound, StrategyRequest, StrategyResponse } from '../types';
const penalty: Record<Compound, { initial: number; slope: number }> = {
  SOFT: { initial: -.48, slope: .065 }, MEDIUM: { initial: -.22, slope: .037 }, HARD: { initial: .12, slope: .021 }, INTERMEDIATE: { initial: 1.4, slope: .05 }, WET: { initial: 2.4, slope: .04 }
};
self.onmessage = (event: MessageEvent<StrategyRequest>) => {
  const { driverId, stints, totalLaps, baseLapTime } = event.data;
  const degradation: number[] = []; let time = 0;
  for (const stint of stints) for (let lap = stint.startLap; lap <= Math.min(stint.endLap, totalLaps); lap++) {
    const age = lap - stint.startLap; const p = penalty[stint.compound]; const loss = p.initial + p.slope * age + .0024 * age ** 2;
    degradation.push(loss); time += baseLapTime + loss;
  }
  time += Math.max(0, stints.length - 1) * 21.8;
  const response: StrategyResponse = { type: 'strategy-result', strategy: { driverId, stints, projectedRaceTime: time, pitLoss: (stints.length - 1) * 21.8, degradation }, alternatives: [
    { label: 'ONE STOP / M → H', time: time + 8.4, delta: 8.4 }, { label: 'TWO STOP / S → M → S', time: time + 2.1, delta: 2.1 }, { label: 'CURRENT STRATEGY', time, delta: 0 }
  ] };
  self.postMessage(response);
};
export {};
