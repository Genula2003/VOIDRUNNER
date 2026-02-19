
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Vector3 } from 'three'

interface GameState {
  gameState: 'MENU' | 'SAFEHOUSE' | 'PLAYING' | 'WIN' | 'FAIL'
  credits: number
  wantedLevel: number
  lastDetectedTime: number
  debug: boolean
  playerPosition: [number, number, number]
  upgrades: {
    speed: number
    jump: number
    wallRun: number
    stealth: number
  }
  setGameState: (state: 'MENU' | 'SAFEHOUSE' | 'PLAYING' | 'WIN' | 'FAIL') => void
  addCredits: (amount: number) => void
  setWantedLevel: (level: number) => void
  setLastDetectedTime: (time: number) => void
  setPlayerPosition: (pos: [number, number, number]) => void
  toggleDebug: () => void
  buyUpgrade: (type: 'speed' | 'jump' | 'wallRun' | 'stealth') => void
  resetGame: () => void
}

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      gameState: 'MENU',
      credits: 0,
      wantedLevel: 0,
      lastDetectedTime: 0,
      debug: false,
      playerPosition: [0, 0, 0],
      upgrades: {
        speed: 1,
        jump: 1,
        wallRun: 1,
        stealth: 1,
      },
      setGameState: (state) => set({ gameState: state }),
      addCredits: (amount) => set((state) => ({ credits: state.credits + amount })),
      setWantedLevel: (level) => set({ wantedLevel: level }),
      setLastDetectedTime: (time) => set({ lastDetectedTime: time }),
      setPlayerPosition: (pos) => set({ playerPosition: pos }),
      toggleDebug: () => set((state) => ({ debug: !state.debug })),
      buyUpgrade: (type) => set((state) => {
        const cost = state.upgrades[type] * 500
        if (state.credits >= cost) {
          return {
            credits: state.credits - cost,
            upgrades: { ...state.upgrades, [type]: state.upgrades[type] + 1 }
          }
        }
        return state
      }),
      resetGame: () => set({
        gameState: 'MENU',
        credits: 0,
        wantedLevel: 0,
        lastDetectedTime: 0,
        debug: false,
        playerPosition: [0, 0, 0],
        upgrades: { speed: 1, jump: 1, wallRun: 1, stealth: 1 }
      }),
    }),
    { name: 'voidrunner-storage' }
  )
)
