import { useEffect, useRef } from 'react';

interface CombatLogProps {
  logs: string[];
}

export function CombatLog({ logs }: CombatLogProps) {
  const logContainerRef = useRef<HTMLDivElement>(null);
  
  // Auto-scroll para o final quando novos logs chegam
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);
  
  return (
    <div className="flex flex-col h-full bg-[#1a1410]">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-[#4a4238]">
        <div className="w-2 h-2 bg-amber-500 rounded-full" />
        <h2 className="text-amber-400 font-bold text-xs uppercase tracking-wider">Combat Log</h2>
      </div>
      
      <div
        ref={logContainerRef}
        className="flex-1 bg-black p-2 overflow-y-auto font-mono text-xs"
      >
        {logs.length === 0 ? (
          <div className="text-gray-600 italic">Aguardando combate...</div>
        ) : (
          logs.map((log, index) => {
            // Colorir mensagens baseado no conteúdo (estilo Tibia)
            let colorClass = 'text-gray-300';
            if (log.includes('morreu') || log.includes('died')) {
              colorClass = 'text-red-400';
            } else if (log.includes('hit') || log.includes('atacou')) {
              colorClass = 'text-orange-400';
            } else if (log.includes('venceu') || log.includes('won')) {
              colorClass = 'text-green-400';
            } else if (log.includes('iniciou') || log.includes('started')) {
              colorClass = 'text-blue-400';
            }
            
            return (
              <div
                key={index}
                className={`${colorClass} py-0.5`}
              >
                {log}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
