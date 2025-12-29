import { CreatureDefinition } from '../../../shared/src/types';

// ============================================================================
// DEFINIÇÕES DE CRIATURAS - ESTILO TIBIA
// ============================================================================

export const CREATURES: Record<string, CreatureDefinition> = {
  // TIME A - Heróis
  knight: {
    id: 'knight',
    name: 'Knight',
    stats: {
      hpMax: 150, // Mais vida (corpo a corpo)
      atk: 15,    // Mais ataque
      def: 5,     // Mais defesa
      rangeTiles: 1, // Ataque corpo a corpo (1 tile)
      moveIntervalTicks: 2,
      attackCooldownTicks: 20,
    },
    spriteKey: 'knight',
  },
  
  paladin: {
    id: 'paladin',
    name: 'Paladin',
    stats: {
      hpMax: 80,  // Menos vida (à distância)
      atk: 12,    // Ataque médio
      def: 2,     // Pouca defesa
      rangeTiles: 5, // Ataca de longe (5 tiles)
      moveIntervalTicks: 2,
      attackCooldownTicks: 18,
    },
    spriteKey: 'paladin',
  },
  
  mage: {
    id: 'mage',
    name: 'Mage',
    stats: {
      hpMax: 60,
      atk: 15,
      def: 1,
      rangeTiles: 6,
      moveIntervalTicks: 3,
      attackCooldownTicks: 20,
    },
    spriteKey: 'mage',
  },
  
  // TIME B - Monstros
  orc: {
    id: 'orc',
    name: 'Orc',
    stats: {
      hpMax: 80,
      atk: 8,
      def: 2,
      rangeTiles: 1,
      moveIntervalTicks: 2,
      attackCooldownTicks: 22,
    },
    spriteKey: 'orc',
  },
  
  orc_archer: {
    id: 'orc_archer',
    name: 'Orc Archer',
    stats: {
      hpMax: 50,
      atk: 6,
      def: 1,
      rangeTiles: 4,
      moveIntervalTicks: 3,
      attackCooldownTicks: 16,
    },
    spriteKey: 'orc_archer',
  },
  
  cyclops: {
    id: 'cyclops',
    name: 'Cyclops',
    stats: {
      hpMax: 150,
      atk: 14,
      def: 5,
      rangeTiles: 1,
      moveIntervalTicks: 4,
      attackCooldownTicks: 30,
    },
    spriteKey: 'cyclops',
  },
  
  dragon: {
    id: 'dragon',
    name: 'Dragon',
    stats: {
      hpMax: 200,
      atk: 18,
      def: 6,
      rangeTiles: 3,
      moveIntervalTicks: 3,
      attackCooldownTicks: 25,
    },
    spriteKey: 'dragon',
  },
  
  skeleton: {
    id: 'skeleton',
    name: 'Skeleton',
    stats: {
      hpMax: 40,
      atk: 5,
      def: 1,
      rangeTiles: 1,
      moveIntervalTicks: 2,
      attackCooldownTicks: 20,
    },
    spriteKey: 'skeleton',
  },
  
  demon: {
    id: 'demon',
    name: 'Demon',
    stats: {
      hpMax: 250,
      atk: 22,
      def: 8,
      rangeTiles: 2,
      moveIntervalTicks: 2,
      attackCooldownTicks: 22,
    },
    spriteKey: 'demon',
  },
};

export function getCreature(id: string): CreatureDefinition {
  const creature = CREATURES[id];
  if (!creature) {
    throw new Error(`Creature not found: ${id}`);
  }
  return creature;
}
