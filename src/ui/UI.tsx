
import { useGameStore } from '../core/store'
import { MainMenu } from './MainMenu'
import { HUD } from './HUD'
import { Safehouse } from './Safehouse'
import { EndScreen } from './EndScreen'
import { Debug } from './Debug'

export function UI() {
  const { gameState, debug } = useGameStore()

  return (
    <div className="fixed inset-0 pointer-events-none select-none">
      <div className="pointer-events-auto w-full h-full">
        {gameState === 'MENU' && <MainMenu />}
        {gameState === 'PLAYING' && <HUD />}
        {gameState === 'SAFEHOUSE' && <Safehouse />}
        {(gameState === 'WIN' || gameState === 'FAIL') && <EndScreen />}
        {debug && <Debug />}
      </div>
    </div>
  )
}
