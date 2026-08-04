import type { Driver, TelemetryFrame } from '../types';

const phase = (id: string) => [...id].reduce((acc, char) => acc + char.charCodeAt(0), 0) * .37;
export function createMockFrame(driver: Driver, time: number): TelemetryFrame {
  const p = phase(driver.id); const lapProgress = (time / 90000 + p) % 1;
  const brakingZone = Math.max(0, Math.sin(lapProgress * Math.PI * 8 + p) - .46) * 1.85;
  const throttle = Math.round(Math.max(4, 100 - brakingZone * 100 - (Math.sin(lapProgress * 25 + p) + 1) * 5));
  const brake = Math.round(Math.min(100, brakingZone * 82));
  const speed = Math.round(112 + throttle * 2.28 - brake * .52 + Math.sin(time / 1800 + p) * 9);
  return { timestamp: time, driverId: driver.id, speed, throttle, brake, rpm: Math.round(6500 + speed * 28 + throttle * 12), gear: Math.max(1, Math.min(8, Math.ceil(speed / 42))), drs: throttle > 92 && brake < 2, lap: 42, distance: lapProgress };
}
