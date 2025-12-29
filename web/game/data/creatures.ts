// ============================================================================
// DEFINIÇÕES DE CRIATURAS - ESTILO TIBIA
// ============================================================================

export interface CreatureInfo {
  id: string;
  name: string;
  hpMax: number;
  atk: number;
  def: number;
  rangeTiles: number;
  moveIntervalTicks: number;
  attackCooldownTicks: number;
  color: string;        // Cor principal do sprite
  borderColor: string;  // Cor da borda
  size: number;         // Tamanho relativo (0.5 - 1.0)
}

export const CREATURES: Record<string, CreatureInfo> = {
  // TIME A - Jogadores
  knight: {
    id: 'knight',
    name: 'Knight',
    hpMax: 150, // Corpo a corpo - tank
    atk: 15,
    def: 5,
    rangeTiles: 1, // Só ataca perto
    moveIntervalTicks: 2,
    attackCooldownTicks: 20,
    color: '#4a9eff',     // Azul
    borderColor: '#2a7edf',
    size: 0.9,
  },
  
  paladin: {
    id: 'paladin',
    name: 'Paladin',
    hpMax: 80,  // Menos vida - ranged
    atk: 12,
    def: 2,
    rangeTiles: 5, // Ataca de longe
    moveIntervalTicks: 2,
    attackCooldownTicks: 18,
    color: '#ff4a4a',     // Vermelho (inimigo)
    borderColor: '#dd2a2a',
    size: 0.85,
  },
  
  mage: {
    id: 'mage',
    name: 'Mage',
    hpMax: 60,
    atk: 15,
    def: 1,
    rangeTiles: 6,
    moveIntervalTicks: 3,
    attackCooldownTicks: 20,
    color: '#aa44ff',
    borderColor: '#8822dd',
    size: 0.8,
  },
  
  // TIME B - Monstros
  orc: {
    id: 'orc',
    name: 'Orc',
    hpMax: 80,
    atk: 8,
    def: 2,
    rangeTiles: 1,
    moveIntervalTicks: 2,
    attackCooldownTicks: 22,
    color: '#55aa55',
    borderColor: '#338833',
    size: 0.85,
  },
  
  orc_archer: {
    id: 'orc_archer',
    name: 'Orc Archer',
    hpMax: 50,
    atk: 6,
    def: 1,
    rangeTiles: 4,
    moveIntervalTicks: 3,
    attackCooldownTicks: 16,
    color: '#77bb77',
    borderColor: '#559955',
    size: 0.75,
  },
  
  cyclops: {
    id: 'cyclops',
    name: 'Cyclops',
    hpMax: 150,
    atk: 14,
    def: 5,
    rangeTiles: 1,
    moveIntervalTicks: 4,
    attackCooldownTicks: 30,
    color: '#aa8866',
    borderColor: '#886644',
    size: 1.0,
  },
  
  dragon: {
    id: 'dragon',
    name: 'Dragon',
    hpMax: 200,
    atk: 18,
    def: 6,
    rangeTiles: 3,
    moveIntervalTicks: 3,
    attackCooldownTicks: 25,
    color: '#ff4444',
    borderColor: '#cc2222',
    size: 1.0,
  },
  
  skeleton: {
    id: 'skeleton',
    name: 'Skeleton',
    hpMax: 40,
    atk: 5,
    def: 1,
    rangeTiles: 1,
    moveIntervalTicks: 2,
    attackCooldownTicks: 20,
    color: '#ddddcc',
    borderColor: '#bbbbaa',
    size: 0.75,
  },
  
  demon: {
    id: 'demon',
    name: 'Demon',
    hpMax: 250,
    atk: 22,
    def: 8,
    rangeTiles: 2,
    moveIntervalTicks: 2,
    attackCooldownTicks: 22,
    color: '#aa2222',
    borderColor: '#881111',
    size: 1.0,
  },
};

export function getCreature(id: string): CreatureInfo | undefined {
  return CREATURES[id];
}
