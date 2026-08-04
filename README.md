# APEX Telemetry Engine

A polished Formula 1-inspired telemetry dashboard and race-strategy simulator. It runs entirely in the browser using generated mock data—no API keys or backend service are required.

## Highlights

- Live animated telemetry for multiple drivers, including speed, throttle, brake, and RPM comparison charts.
- Interactive 3D race-track view with selectable cars, heatmap, and camera modes.
- Strategy lab with adjustable stint boundaries and an off-main-thread Web Worker calculation.
- 3D car showroom with team liveries, aero-flow and X-ray views, exploded assembly, and component hotspots.
- Responsive React interface with playback controls, dark OLED mode, and session controls.

## Tech stack

React 18, TypeScript, Vite, Zustand, Three.js, React Three Fiber, React Three Drei, Framer Motion, and Lucide icons.

## Getting started

### Prerequisites

- Node.js 20 LTS or later
- npm 10 or later

### Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Type-check and create a production build in `dist/`. |
| `npm run preview` | Serve the production build locally. |

## Routes

| Route | View |
| --- | --- |
| `/` | Race Control dashboard |
| `/showroom` | 3D Car Showroom |
| `/strategy-lab` | Race Strategy Lab |

## Project structure

```text
src/
  components/       Dashboard, 3D scene, charts, and strategy UI
  data/             Generated mock telemetry stream
  workers/          Off-main-thread strategy calculation
  store.ts          Zustand application state
  types.ts          Shared TypeScript types
public/models/      Static 3D model assets
```

## Notes

This is a demonstration project. Driver, team, session, and telemetry data are simulated and are not sourced from a live Formula 1 feed. Formula 1 and team names are used for illustrative purposes only.

## License

No license has been selected yet. Add a license file before distributing or accepting outside contributions.
