import {
  GameState,
  GameStatus,
  EntityState,
  MapDefinition,
  TeamId,
} from '../../../shared/src/types';
import { GameEvent } from '../../../shared/src/messages';
import { getMap } from '../data/maps';
import { getCreature } from '../data/creatures';
import { selectTarget } from './rules/targeting';
import { updateMovement } from './rules/movement';
import { tryAttack } from './rules/combat';

// ============================================================================
// GAME ENGINE - MOTOR AUTORITATIVO
// ============================================================================

export class GameEngine {
  private state: GameState;
  private map: MapDefinition;
  private events: GameEvent[];
  
  constructor(mapId: string = 'arena') {
    this.map = getMap(mapId);
    this.events = [];
    
    this.state = {
      tick: 0,
      status: 'idle',
      entities: [],
      winner: null,
      reason: null,
    };
  }
  
  // ==========================================================================
  // CONTROLE DO JOGO
  // ==========================================================================
  
  startMatch(): void {
    if (this.state.status === 'running') {
      return;
    }
    
    this.resetMatch();
    this.state.status = 'running';
    this.logEvent('match_start', 'Match started!');
  }
  
  pauseMatch(): void {
    if (this.state.status === 'running') {
      this.state.status = 'paused';
      this.logEvent('match_pause', 'Match paused');
    }
  }
  
  resumeMatch(): void {
    if (this.state.status === 'paused') {
      this.state.status = 'running';
      this.logEvent('match_resume', 'Match resumed');
    }
  }
  
  resetMatch(): void {
    this.state.tick = 0;
    this.state.status = 'idle';
    this.state.winner = null;
    this.state.reason = null;
    this.events = [];
    
    // Spawnar entidades
    this.state.entities = this.map.spawns.map((spawn, index) => {
      const creature = getCreature(spawn.creatureId);
      
      const entity: EntityState = {
        id: `entity_${index}`,
        team: spawn.team,
        creatureId: spawn.creatureId,
        pos: { ...spawn.pos },
        hp: creature.stats.hpMax,
        hpMax: creature.stats.hpMax,
        alive: true,
        targetId: null,
        moveCooldown: 0,
        attackCooldown: 0,
      };
      
      return entity;
    });
  }
  
  // ==========================================================================
  // TICK - ATUALIZAÇÃO DO JOGO
  // ==========================================================================
  
  tick(): void {
    if (this.state.status !== 'running') {
      return;
    }
    
    this.state.tick++;
    
    // 1. Atualizar cooldowns
    this.updateCooldowns();
    
    // 2. Selecionar alvos
    this.updateTargets();
    
    // 3. Processar cada entidade (movimento + ataque)
    for (const entity of this.state.entities) {
      if (!entity.alive) continue;
      
      const target = this.findEntityById(entity.targetId);
      
      // Movimento
      this.processMovement(entity, target);
      
      // Ataque
      this.processAttack(entity, target);
    }
    
    // 4. Verificar fim de partida
    this.checkMatchEnd();
  }
  
  // ==========================================================================
  // LÓGICA INTERNA
  // ==========================================================================
  
  private updateCooldowns(): void {
    for (const entity of this.state.entities) {
      if (!entity.alive) continue;
      
      if (entity.moveCooldown > 0) {
        entity.moveCooldown--;
      }
      
      if (entity.attackCooldown > 0) {
        entity.attackCooldown--;
      }
    }
  }
  
  private updateTargets(): void {
    for (const entity of this.state.entities) {
      if (!entity.alive) continue;
      
      // Se alvo atual morreu ou não existe, selecionar novo
      const currentTarget = this.findEntityById(entity.targetId);
      if (!currentTarget || !currentTarget.alive) {
        const newTarget = selectTarget(entity, this.state.entities);
        entity.targetId = newTarget ? newTarget.id : null;
      }
    }
  }
  
  private processMovement(entity: EntityState, target: EntityState | null): void {
    const result = updateMovement(entity, target, this.map, this.state.entities);
    
    if (result.moved && result.newPos) {
      const creature = getCreature(entity.creatureId);
      
      entity.pos = result.newPos;
      entity.moveCooldown = creature.stats.moveIntervalTicks;
      
      // Log opcional (pode gerar muito log)
      // this.logEvent('move', `${creature.name} moved to (${result.newPos.x}, ${result.newPos.y})`);
    }
  }
  
  private processAttack(entity: EntityState, target: EntityState | null): void {
    const result = tryAttack(entity, target);
    
    if (result.attacked) {
      const attacker = getCreature(entity.creatureId);
      const targetCreature = getCreature(target!.creatureId);
      const creature = getCreature(entity.creatureId);
      
      entity.attackCooldown = creature.stats.attackCooldownTicks;
      
      this.logEvent(
        'attack',
        `${attacker.name} attacked ${targetCreature.name} for ${result.damage} damage`
      );
      
      if (result.targetDied) {
        this.logEvent('death', `${targetCreature.name} died!`);
      }
    }
  }
  
  private checkMatchEnd(): void {
    const teamA = this.state.entities.filter((e) => e.team === 'A' && e.alive);
    const teamB = this.state.entities.filter((e) => e.team === 'B' && e.alive);
    
    if (teamA.length === 0) {
      this.endMatch('B', 'Team A eliminated');
    } else if (teamB.length === 0) {
      this.endMatch('A', 'Team B eliminated');
    }
  }
  
  private endMatch(winner: TeamId, reason: string): void {
    this.state.status = 'finished';
    this.state.winner = winner;
    this.state.reason = reason;
    
    this.logEvent('match_end', `Match ended! Winner: Team ${winner}. ${reason}`);
  }
  
  // ==========================================================================
  // HELPERS
  // ==========================================================================
  
  private findEntityById(id: string | null): EntityState | null {
    if (!id) return null;
    return this.state.entities.find((e) => e.id === id) || null;
  }
  
  private logEvent(type: GameEvent['type'], message: string): void {
    this.events.push({
      tick: this.state.tick,
      type,
      message,
    });
  }
  
  // ==========================================================================
  // GETTERS
  // ==========================================================================
  
  getSnapshot(): GameState {
    // Retornar cópia profunda do estado
    return JSON.parse(JSON.stringify(this.state));
  }
  
  getEvents(): GameEvent[] {
    const events = [...this.events];
    this.events = []; // Limpar eventos depois de consumir
    return events;
  }
  
  getStatus(): GameStatus {
    return this.state.status;
  }
}
