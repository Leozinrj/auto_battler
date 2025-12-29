// ============================================================================
// TIPOS BÁSICOS
// ============================================================================

export interface Vector2 {
  x: number;
  y: number;
}

export type EntityId = string;
export type TeamId = 'A' | 'B';

// ============================================================================
// STATS E CONFIGURAÇÃO DE ENTIDADES
// ============================================================================

export interface EntityStats {
  hpMax: number;
  atk: number;
  def: number;
  rangeTiles: number;
  moveIntervalTicks: number;
  attackCooldownTicks: number;
}

export interface CreatureDefinition {
  id: string;
  name: string;
  stats: EntityStats;
  spriteKey: string;
}

// ============================================================================
// ESTADO DE ENTIDADES (RUNTIME)
// ============================================================================

export interface EntityState {
  id: EntityId;
  team: TeamId;
  creatureId: string;
  pos: Vector2;
  hp: number;
  hpMax: number;
  alive: boolean;
  targetId: EntityId | null;
  moveCooldown: number;
  attackCooldown: number;
}

// ============================================================================
// MAPA
// ============================================================================

export interface SpawnPoint {
  pos: Vector2;
  team: TeamId;
  creatureId: string;
}

export interface MapDefinition {
  width: number;
  height: number;
  tileSize: number;
  blocked: boolean[][];
  spawns: SpawnPoint[];
  ground: number[][];  // IDs dos tiles de chão
  walls: number[][];   // IDs dos tiles de parede/objetos
}

// ============================================================================
// ESTADO DO JOGO (AUTORITATIVO)
// ============================================================================

export type GameStatus = 'idle' | 'running' | 'paused' | 'finished';

export interface GameState {
  tick: number;
  status: GameStatus;
  entities: EntityState[];
  winner: TeamId | null;
  reason: string | null;
  mapId: string;
}

// ============================================================================
// CONFIGURAÇÃO DO JOGO
// ============================================================================

export interface GameConfig {
  mapId: string;
  tickRate: number;
}

// ============================================================================
// CONSTANTES
// ============================================================================

export const CONSTANTS = {
  TICK_RATE: 20,
  TICK_MS: 50,
  MAP_WIDTH: 15,
  MAP_HEIGHT: 11,
  TILE_SIZE: 32,
} as const;

// ============================================================================
// MENSAGENS: CLIENT → SERVER
// ============================================================================

export type ClientMessage =
  | { type: 'START_MATCH' }
  | { type: 'PAUSE_MATCH' }
  | { type: 'RESET_MATCH' };

// ============================================================================
// MENSAGENS: SERVER → CLIENT
// ============================================================================

export type ServerMessage =
  | { type: 'STATE_SNAPSHOT'; payload: GameState }
  | { type: 'EVENT_LOG'; payload: string }
  | { type: 'MATCH_ENDED'; winner: 'A' | 'B' | null; reason: string };

// ============================================================================
// EVENTOS DE LOG
// ============================================================================

export interface GameEvent {
  tick: number;
  type: 'attack' | 'damage' | 'death' | 'move' | 'match_end';
  message: string;
}
