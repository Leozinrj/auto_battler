import { EntityState, MapDefinition, Vector2 } from '../../../../shared/src/types';
import { findNextStep } from './pathfinding';
import { getCreature } from '../../data/creatures';

// ============================================================================
// MOVIMENTO - MOVER EM GRID COM COOLDOWN
// ============================================================================

export function updateMovement(
  entity: EntityState,
  target: EntityState | null,
  map: MapDefinition,
  allEntities: EntityState[]
): { moved: boolean; newPos: Vector2 | null } {
  if (!target) {
    return { moved: false, newPos: null };
  }
  
  // Verificar cooldown de movimento
  if (entity.moveCooldown > 0) {
    return { moved: false, newPos: null };
  }
  
  const creature = getCreature(entity.creatureId);
  
  // Verificar se já está em range
  const dist = Math.abs(entity.pos.x - target.pos.x) + Math.abs(entity.pos.y - target.pos.y);
  if (dist <= creature.stats.rangeTiles) {
    return { moved: false, newPos: null };
  }
  
  // Encontrar próximo passo
  const nextStep = findNextStep(
    entity.pos,
    target.pos,
    map.blocked,
    map.width,
    map.height
  );
  
  if (!nextStep) {
    return { moved: false, newPos: null };
  }
  
  // Verificar se a posição está ocupada por outra entidade
  const occupied = allEntities.some(
    (e) => e.alive && e.id !== entity.id && e.pos.x === nextStep.x && e.pos.y === nextStep.y
  );
  
  if (occupied) {
    return { moved: false, newPos: null };
  }
  
  return { moved: true, newPos: nextStep };
}
