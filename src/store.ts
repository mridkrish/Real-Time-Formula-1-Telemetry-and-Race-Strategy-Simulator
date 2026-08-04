import { create } from 'zustand';
import type { CameraMode, Driver, StrategyStint, TelemetryFrame } from './types';

interface AppState {
  primary: string; secondary: string; selected: string; playing: boolean; rate: number; progress: number;
  cameraMode: CameraMode; heatmap: boolean; telemetry: Record<string, TelemetryFrame[]>; stints: StrategyStint[];
  setPrimary: (id: string) => void; setSecondary: (id: string) => void; setSelected: (id: string) => void;
  togglePlaying: () => void; setRate: (rate: number) => void; setProgress: (progress: number) => void;
  setCameraMode: (mode: CameraMode) => void; toggleHeatmap: () => void; appendFrame: (frame: TelemetryFrame) => void;
  setStints: (stints: StrategyStint[]) => void;
}
export const drivers: Driver[] = [
  { id: 'ver', number: 1, name: 'VERSTAPPEN', team: 'RED BULL RACING', color: '#3671c6', compound: 'HARD' },
  { id: 'nor', number: 4, name: 'NORRIS', team: 'MCLAREN', color: '#ff8000', compound: 'MEDIUM' },
  { id: 'ham', number: 44, name: 'HAMILTON', team: 'FERRARI', color: '#dc0000', compound: 'SOFT' },
  { id: 'lec', number: 16, name: 'LECLERC', team: 'FERRARI', color: '#e8002d', compound: 'HARD' },
  { id: 'rus', number: 63, name: 'RUSSELL', team: 'MERCEDES', color: '#27f4d2', compound: 'MEDIUM' },
  { id: 'pia', number: 81, name: 'PIASTRI', team: 'MCLAREN', color: '#ff8000', compound: 'SOFT' }
];
export const useAppStore = create<AppState>((set) => ({
  primary: 'ver', secondary: 'nor', selected: 'ver', playing: true, rate: 1, progress: .59, cameraMode: 'global', heatmap: true, telemetry: {},
  stints: [{ compound: 'MEDIUM', startLap: 1, endLap: 22 }, { compound: 'HARD', startLap: 23, endLap: 51 }, { compound: 'SOFT', startLap: 52, endLap: 71 }],
  setPrimary: primary => set({ primary }), setSecondary: secondary => set({ secondary }), setSelected: selected => set({ selected }),
  togglePlaying: () => set(s => ({ playing: !s.playing })), setRate: rate => set({ rate }), setProgress: progress => set({ progress }),
  setCameraMode: cameraMode => set({ cameraMode }), toggleHeatmap: () => set(s => ({ heatmap: !s.heatmap })),
  appendFrame: frame => set(s => { const stream = [...(s.telemetry[frame.driverId] ?? []), frame].slice(-900); return { telemetry: { ...s.telemetry, [frame.driverId]: stream } }; }),
  setStints: stints => set({ stints })
}));
