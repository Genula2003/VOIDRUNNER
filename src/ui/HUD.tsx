
import { useGameStore } from '../core/store'
import { Shield, Timer, AlertTriangle } from 'lucide-react'

export function HUD() {
  const { wantedLevel, credits, gameState } = useGameStore()

  // We don't have missionState in store, but we can infer it or just leave it for now.
  // Actually, let's keep it simple as requested, but maybe add a small touch.

  return (
    <div className="p-6 h-full flex flex-col justify-between">
      <div className="flex justify-between items-start">
        <div className="glass-panel p-4 w-48">
          <div className="flex items-center gap-2 text-cyber-blue mb-1">
            <Shield size={16} />
            <span className="text-xs font-bold uppercase tracking-widest">Status</span>
          </div>
          <div className="text-2xl font-mono">{wantedLevel > 0 ? 'CAUTION' : 'STABLE'}</div>
        </div>

        <div className="glass-panel p-4 flex flex-col items-end">
          <div className="flex items-center gap-2 text-cyber-neon mb-1">
            <span className="text-xs font-bold uppercase tracking-widest">Wanted Level</span>
            <AlertTriangle size={16} />
          </div>
          <div className="flex gap-1">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`w-8 h-2 ${i <= wantedLevel ? 'bg-cyber-neon shadow-[0_0_10px_rgba(188,0,255,0.8)]' : 'bg-white/10'}`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-end">
        <div className="glass-panel p-4">
          <div className="text-xs text-gray-500 uppercase">Credits</div>
          <div className="text-3xl font-mono text-white">{credits}</div>
        </div>

        <div className="glass-panel p-6 border-l-4 border-l-cyber-blue">
          <div className="flex items-center gap-4">
            <div className="bg-cyber-blue/20 p-2 rounded">
              <Timer className="text-cyber-blue" />
            </div>
            <div>
              <div className="text-xs text-gray-500 uppercase">Objective</div>
              <div className="text-xl font-bold">
                {gameState === 'PLAYING' ? 'COMPLETE DELIVERY' : 'INACTIVE'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
