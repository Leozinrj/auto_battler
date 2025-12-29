import { performance } from 'perf_hooks';
import { GameEngine } from './gameEngine';

// ============================================================================
// GAME LOOP - TICK FIXO COM COMPENSAÇÃO DE DRIFT
// ============================================================================

export class GameLoop {
  private engine: GameEngine;
  private tickRate: number;
  private tickMs: number;
  private running: boolean;
  private lastTime: number;
  private accumulator: number;
  private intervalId: NodeJS.Timeout | null;
  
  constructor(engine: GameEngine, tickRate: number = 20) {
    this.engine = engine;
    this.tickRate = tickRate;
    this.tickMs = 1000 / tickRate;
    this.running = false;
    this.lastTime = 0;
    this.accumulator = 0;
    this.intervalId = null;
  }
  
  start(): void {
    if (this.running) return;
    
    this.running = true;
    this.lastTime = performance.now();
    this.accumulator = 0;
    
    // Usar setInterval como base, mas com compensação
    this.intervalId = setInterval(() => this.update(), this.tickMs);
  }
  
  stop(): void {
    this.running = false;
    
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
  
  private update(): void {
    if (!this.running) return;
    
    const now = performance.now();
    const delta = now - this.lastTime;
    this.lastTime = now;
    
    this.accumulator += delta;
    
    // Processar ticks acumulados
    let ticksProcessed = 0;
    const maxTicks = 5; // Limite para evitar "death spiral"
    
    while (this.accumulator >= this.tickMs && ticksProcessed < maxTicks) {
      this.engine.tick();
      this.accumulator -= this.tickMs;
      ticksProcessed++;
    }
    
    // Se acumulou muito, descartar (evita tentar "recuperar" atraso infinito)
    if (this.accumulator > this.tickMs * 10) {
      this.accumulator = 0;
    }
  }
  
  isRunning(): boolean {
    return this.running;
  }
}
