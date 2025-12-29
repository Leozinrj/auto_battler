import { EntityState, TeamId } from '../../../../shared/src/types';
import { manhattanDistance } from './pathfinding';

// ============================================================================
// TARGETING - SELECIONAR ALVO MAIS PRÓXIMO
// ============================================================================

export function selectTarget(
  entity: EntityState,
  allEntities: EntityState[]
): EntityState | null {
  // Filtrar inimigos vivos do time oposto
  const enemies = allEntities.filter(
    (e) => e.alive && e.team !== entity.team
  );
  
  if (enemies.length === 0) {
    return null;
  }
  
  // Encontrar o mais próximo (Manhattan distance)
  let closest = enemies[0];
  let minDist = manhattanDistance(entity.pos, closest.pos);
  
  for (let i = 1; i < enemies.length; i++) {
    const dist = manhattanDistance(entity.pos, enemies[i].pos);
    
    // Desempate: menor HP
    if (dist < minDist || (dist === minDist && enemies[i].hp < closest.hp)) {
      closest = enemies[i];
      minDist = dist;
    }
  }
  
  return closest;
}

export function isInRange(
  attacker: EntityState,
  target: EntityState,
  range: number
): boolean {
  const dist = manhattanDistance(attacker.pos, target.pos);
  return dist <= range;
}
