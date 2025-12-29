import { GameState } from '../types';

interface HUDProps {
  gameState: GameState | null;
  connected: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}

export function HUD({ gameState, connected, onStart, onPause, onReset }: HUDProps) {
  const isRunning = gameState?.status === 'running';
  const isPaused = gameState?.status === 'paused';
  const isFinished = gameState?.status === 'finished';
  
  // Contar entidades vivas por time
  const teamAAlive = gameState?.entities.filter(e => e.team === 'A' && e.alive).length || 0;
  const teamBAlive = gameState?.entities.filter(e => e.team === 'B' && e.alive).length || 0;
  
  return (
    <div className="flex flex-col h-full">
      {/* Painel de Monstros/Bestiário */}
      <div className="border-b-2 border-[#4a4238] p-3 bg-[#1a1410]">
        <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#4a4238]">
          <div className="w-2 h-2 bg-amber-500 rounded-full" />
          <h2 className="text-amber-400 font-bold text-sm uppercase tracking-wider">Monstros</h2>
        </div>
        
        <div className="space-y-2">
          {gameState?.entities.filter(e => e.team === 'B').map((entity) => (
            <div key={entity.id} className="bg-[#0f0c0a] border border-[#4a4238] rounded p-2">
              <div className="flex items-center justify-between mb-1">
                <span className="text-red-400 font-semibold text-xs">{entity.id}</span>
                <span className={`text-xs ${entity.alive ? 'text-green-400' : 'text-gray-600'}`}>
                  {entity.alive ? '⚔️ Vivo' : '💀 Morto'}
                </span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    width: `${(entity.hp / entity.hpMax) * 100}%`,
                    backgroundColor: entity.hp > entity.hpMax * 0.5 ? '#22c55e' : 
                                   entity.hp > entity.hpMax * 0.25 ? '#f59e0b' : '#ef4444'
                  }}
                />
              </div>
              <div className="text-xs text-gray-400 mt-1">
                HP: {entity.hp}/{entity.hpMax}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Painel de Status/Info */}
      <div className="border-b-2 border-[#4a4238] p-3 bg-[#1a1410]">
        <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#4a4238]">
          <div className="w-2 h-2 bg-blue-500 rounded-full" />
          <h2 className="text-blue-400 font-bold text-sm uppercase tracking-wider">Status</h2>
        </div>
        
        <div className="space-y-2 text-xs">
          <div className="flex justify-between items-center bg-[#0f0c0a] border border-[#4a4238] rounded p-2">
            <span className="text-gray-400">Conexão:</span>
            <span className={`font-semibold ${connected ? 'text-green-400' : 'text-red-400'}`}>
              {connected ? '🟢 Online' : '🔴 Offline'}
            </span>
          </div>
          
          <div className="flex justify-between items-center bg-[#0f0c0a] border border-[#4a4238] rounded p-2">
            <span className="text-gray-400">Tick:</span>
            <span className="text-white font-mono">{gameState?.tick || 0}</span>
          </div>
          
          <div className="flex justify-between items-center bg-[#0f0c0a] border border-[#4a4238] rounded p-2">
            <span className="text-gray-400">Heróis:</span>
            <span className="text-blue-400 font-semibold">{teamAAlive}</span>
          </div>
          
          <div className="flex justify-between items-center bg-[#0f0c0a] border border-[#4a4238] rounded p-2">
            <span className="text-gray-400">Inimigos:</span>
            <span className="text-red-400 font-semibold">{teamBAlive}</span>
          </div>
        </div>
      </div>

      {/* Painel de Heróis */}
      <div className="border-b-2 border-[#4a4238] p-3 bg-[#1a1410] flex-1">
        <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#4a4238]">
          <div className="w-2 h-2 bg-blue-500 rounded-full" />
          <h2 className="text-blue-400 font-bold text-sm uppercase tracking-wider">Heróis</h2>
        </div>
        
        <div className="space-y-2">
          {gameState?.entities.filter(e => e.team === 'A').map((entity) => (
            <div key={entity.id} className="bg-[#0f0c0a] border border-[#4a4238] rounded p-2">
              <div className="flex items-center justify-between mb-1">
                <span className="text-blue-400 font-semibold text-xs">{entity.id}</span>
                <span className={`text-xs ${entity.alive ? 'text-green-400' : 'text-gray-600'}`}>
                  {entity.alive ? '⚔️ Vivo' : '💀 Morto'}
                </span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    width: `${(entity.hp / entity.hpMax) * 100}%`,
                    backgroundColor: entity.hp > entity.hpMax * 0.5 ? '#22c55e' : 
                                   entity.hp > entity.hpMax * 0.25 ? '#f59e0b' : '#ef4444'
                  }}
                />
              </div>
              <div className="text-xs text-gray-400 mt-1">
                HP: {entity.hp}/{entity.hpMax}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mensagem de vitória */}
      {isFinished && gameState?.winner && (
        <div className="m-3 p-3 bg-amber-900 border-2 border-amber-500 rounded">
          <div className="text-amber-200 font-bold text-center text-sm">
            🏆 VITÓRIA DO TIME {gameState.winner}!
          </div>
        </div>
      )}

      {/* Controles - fixos no rodapé */}
      <div className="p-3 border-t-2 border-[#4a4238] bg-[#0f0c0a] space-y-2">
        <button
          onClick={onStart}
          disabled={!connected || isRunning}
          className="w-full px-4 py-3 bg-green-700 hover:bg-green-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-white rounded font-bold transition-colors shadow-lg text-sm uppercase tracking-wider"
        >
          {isRunning ? '▶️ Em Batalha' : isPaused ? '▶️ Retomar' : '▶️ Iniciar Batalha'}
        </button>
        
        <div className="flex gap-2">
          <button
            onClick={onPause}
            disabled={!connected || !isRunning}
            className="flex-1 px-3 py-2 bg-amber-700 hover:bg-amber-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-white rounded font-semibold transition-colors text-xs"
          >
            ⏸️ Pausar
          </button>
          
          <button
            onClick={onReset}
            disabled={!connected}
            className="flex-1 px-3 py-2 bg-red-700 hover:bg-red-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-white rounded font-semibold transition-colors text-xs"
          >
            🔄 Reset
          </button>
        </div>
      </div>
    </div>
  );
}
