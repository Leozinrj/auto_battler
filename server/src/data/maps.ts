import { MapDefinition } from '../../../shared/src/types';

// ============================================================================
// MAPA - ARENA ESTILO TIBIA
// Mapa simples 15x11, todo marrom, apenas paredes nas bordas
// ============================================================================

export const MAP_ARENA: MapDefinition = {
  width: 15,
  height: 11,
  tileSize: 32,
  
  // Matriz de bloqueio: apenas bordas
  blocked: generateBlockedMap(),
  
  // Spawns espalhados
  spawns: [
    // Team A (Heróis) - Knight corpo a corpo
    { pos: { x: 3, y: 5 }, team: 'A', creatureId: 'knight' },
    
    // Team B (Inimigos) - Paladin à distância
    { pos: { x: 11, y: 5 }, team: 'B', creatureId: 'paladin' },
  ],
};

function generateBlockedMap(): boolean[][] {
  const width = 15;
  const height = 11;
  const blocked: boolean[][] = [];
  
  // Inicializar tudo como não bloqueado (walkable)
  for (let x = 0; x < width; x++) {
    blocked[x] = [];
    for (let y = 0; y < height; y++) {
      blocked[x][y] = false;
    }
  }
  
  // Apenas bordas são bloqueadas (paredes)
  for (let x = 0; x < width; x++) {
    blocked[x][0] = true;           // Parede superior
    blocked[x][height - 1] = true;  // Parede inferior
  }
  for (let y = 0; y < height; y++) {
    blocked[0][y] = true;           // Parede esquerda
    blocked[width - 1][y] = true;   // Parede direita
  }
  
  return blocked;
}

export const MAPS: Record<string, MapDefinition> = {
  arena: MAP_ARENA,
};

export function getMap(id: string): MapDefinition {
  const map = MAPS[id];
  if (!map) {
    throw new Error(`Map not found: ${id}`);
  }
  return map;
}
