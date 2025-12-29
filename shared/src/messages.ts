import { GameState } from './types';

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
  type: 'attack' | 'damage' | 'death' | 'move' | 'match_end' | 'match_start' | 'match_pause' | 'match_resume';
  message: string;
}
