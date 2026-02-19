# VOIDRUNNER

A high-octane 3D Cyberpunk Parkour Delivery Game built with React, Three.js, and Rapier.

## 🎮 Game Overview

In **VOIDRUNNER**, you are a freelance courier in the neon-drenched district of Neon Slums. Navigate the rooftops using advanced parkour techniques, deliver high-value packages, and evade the corporate security drones.

### Core Features
- **Fluid Parkour:** Wall-running, wall-jumping, and tactical sliding.
- **Dynamic AI:** Patrol and Hunter drones with vision-cone detection and a multi-tier Wanted system.
- **Contract System:** Accept missions, locate pickup zones, and deliver under pressure.
- **Economy & Upgrades:** Earn credits to upgrade your speed, jump height, and stealth capabilities.
- **Atmospheric World:** Procedural neon city with volumetric fog, rain, and cinematic post-processing.
- **Premium UI:** Futuristic glassmorphism interface built with TailwindCSS.

## 🛠 Tech Stack
- **Engine:** [Three.js](https://threejs.org/) with [@react-three/fiber](https://github.com/pmndrs/react-three-fiber)
- **Physics:** [@react-three/rapier](https://github.com/pmndrs/react-three-rapier) (Rapier3D)
- **Framework:** [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **State Management:** [Zustand](https://github.com/pmndrs/zustand)
- **Styling:** [TailwindCSS](https://tailwindcss.com/)
- **Post-processing:** [@react-three/postprocessing](https://github.com/pmndrs/react-postprocessing)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development
Start the development server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### Production Build
Build the project for production:
```bash
npm run build
```
The output will be in the `dist/` directory.

## 🕹 Controls
- **WASD:** Movement
- **SPACE:** Jump (Press against walls to Wall Jump)
- **SHIFT:** Sprint
- **CTRL:** Slide
- **E:** Interact (Accept Mission / Pickup Package)
- **F1:** Toggle Debug Overlay

## 🏗 Project Structure
```
src/
├── ai/        # Drone AI, Detection, and Wanted systems
├── audio/     # Audio management (ready for assets)
├── core/      # Main Game loop, Camera, Effects, and Store
├── missions/  # Mission Manager, Contracts, and Markers
├── player/    # 3rd person controller and Parkour logic
├── ui/        # React components for HUD, Menus, and Shop
├── utils/     # Math and Helper functions
└── world/     # City generation, Lighting, and Environment
```

## 📈 Expansion Guide

### 1. Adding New Districts
- Create a new world component in `src/world/`.
- Use the `InstancedMesh` approach found in `World.tsx` for high-performance building generation.
- Update `Game.tsx` to switch world components based on the current level or mission.

### 2. Creating New Missions
- Add new contract definitions to `src/missions/contracts.ts`.
- Define custom `pickupPos` and `deliveryPos`.
- You can add new mission types (e.g., "Survival", "Stealth") by extending the `Mission` interface and updating `MissionManager.tsx`.

### 3. Adding New Drone Types
- Create a new component in `src/ai/` (e.g., `HeavyDrone.tsx`).
- Adjust the `detectionRadius` and `speed` in the drone's props.
- Update `DroneManager.tsx` to spawn different drone types based on the `wantedLevel`.

### 4. Customizing Aesthetics
- Modify `tailwind.config.js` to change the "VOIDVAULT" color palette.
- Adjust post-processing values in `src/core/Effects.tsx` for different visual moods (e.g., more bloom, different color grading).

## 📄 License
MIT
