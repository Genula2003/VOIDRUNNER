
import { useGameStore } from '../core/store'
import { CONTRACTS } from '../missions/contracts'
import { ShoppingCart, Package } from 'lucide-react'

export function Safehouse() {
  const { credits, upgrades, buyUpgrade, setGameState } = useGameStore()

  return (
    <div className="flex p-10 gap-10 h-full bg-black/40 backdrop-blur-sm">
      <div className="flex-1 glass-panel p-6 flex flex-col">
        <h2 className="text-3xl font-bold text-cyber-blue mb-6 flex items-center gap-2">
          <Package /> AVAILABLE CONTRACTS
        </h2>
        <div className="space-y-4 overflow-y-auto">
          {CONTRACTS.map((contract) => (
            <div key={contract.id} className="border border-white/10 p-4 rounded bg-white/5 hover:bg-white/10 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-white">{contract.title}</h3>
                <span className="text-cyber-blue font-mono">{contract.reward} CR</span>
              </div>
              <p className="text-gray-400 text-sm mb-4">{contract.description}</p>
              <button
                onClick={() => setGameState('PLAYING')}
                className="w-full py-2 bg-cyber-blue text-black font-bold rounded hover:brightness-110 transition-all"
              >
                ACCEPT MISSION
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="w-96 glass-panel p-6">
        <h2 className="text-3xl font-bold text-cyber-neon mb-6 flex items-center gap-2">
          <ShoppingCart /> UPGRADES
        </h2>
        <div className="mb-6">
          <p className="text-gray-400">CREDITS</p>
          <p className="text-3xl font-mono text-white">{credits} CR</p>
        </div>
        <div className="space-y-4">
          {(['speed', 'jump', 'wallRun', 'stealth'] as const).map((type) => (
            <div key={type} className="flex justify-between items-center border-b border-white/5 pb-2">
              <div>
                <p className="capitalize text-white">{type}</p>
                <p className="text-xs text-gray-500">Level {upgrades[type]}</p>
              </div>
              <button
                onClick={() => buyUpgrade(type)}
                disabled={credits < upgrades[type] * 500}
                className="px-4 py-1 bg-cyber-neon/20 border border-cyber-neon text-cyber-neon text-xs rounded disabled:opacity-30"
              >
                {upgrades[type] * 500} CR
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={() => setGameState('MENU')}
          className="mt-10 w-full py-2 border border-white/20 text-white rounded hover:bg-white/5"
        >
          LOG OUT
        </button>
      </div>
    </div>
  )
}
