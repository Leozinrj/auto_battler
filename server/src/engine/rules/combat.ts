import { EntityState } from '../../../../shared/src/types';
import { getCreature } from '../../data/creatures';
import { isInRange } from './targeting';

// ============================================================================
// COMBATE - ATAQUE E DANO
// ============================================================================

export interface AttackResult {
  attacked: boolean;
  damage: number;
  targetDied: boolean;
}

export function tryAttack(
  attacker: EntityState,
  target: EntityState | null
): AttackResult {
  const result: AttackResult = {
    attacked: false,
    damage: 0,
    targetDied: false,
  };
  
  if (!target || !target.alive) {
    return result;
  }
  
  // Verificar cooldown
  if (attacker.attackCooldown > 0) {
    return result;
  }
  
  const attackerCreature = getCreature(attacker.creatureId);
  const targetCreature = getCreature(target.creatureId);
  
  // Verificar range
  if (!isInRange(attacker, target, attackerCreature.stats.rangeTiles)) {
    return result;
  }
  
  // Calcular dano
  const baseDamage = attackerCreature.stats.atk - targetCreature.stats.def;
  const damage = Math.max(1, baseDamage);
  
  result.attacked = true;
  result.damage = damage;
  
  // Aplicar dano
  target.hp -= damage;
  
  if (target.hp <= 0) {
    target.hp = 0;
    target.alive = false;
    result.targetDied = true;
  }
  
  return result;
}
