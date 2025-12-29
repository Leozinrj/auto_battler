// ============================================================================
// DEFINIÇÃO DO MAPA - ARENA ESTILO TIBIA
// ============================================================================
// Sistema simples: tudo é walkable exceto paredes

export interface TileInfo {
  name: string;
  color: string;
  blocked: boolean;
  borderColor?: string;
}

export const TILE_TYPES: Record<number, TileInfo> = {
  0: { name: 'arena_floor', color: '#8b7355', blocked: false, borderColor: '#7b6345' }, // Chão marrom walkable
  1: { name: 'stone_wall', color: '#4a4a4a', blocked: true, borderColor: '#3a3a3a' }, // Parede
};

// Arena 15x11 - Todo marrom (pronto para sprites do Tibia)
// 0 = Chão walkable (marrom), 1 = Parede
export const ARENA_MAP = {
  width: 15,
  height: 11,
  tileSize: 32,
  name: 'Tibia Arena',
  
  // Mapa: paredes só nas bordas, resto tudo walkable
  ground: [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1], // Parede superior
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1], // Parede inferior
  ],
  
  // Sem objetos por enquanto (você adicionará sprites depois)
  objects: [
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  ],
  
  // Spawns espalhados na arena
  spawns: {
    teamA: [
      { x: 3, y: 5, creatureId: 'knight' },
    ],
    teamB: [
      { x: 11, y: 3, creatureId: 'orc' },
      { x: 11, y: 7, creatureId: 'orc_archer' },
    ],
  },
};

// Gerar matriz de bloqueio simples (apenas paredes bloqueiam)
export function generateBlockedMatrix(ground: number[][], objects: number[][]): boolean[][] {
  const height = ground.length;
  const width = ground[0].length;
  const blocked: boolean[][] = [];
  
  for (let x = 0; x < width; x++) {
    blocked[x] = [];
    for (let y = 0; y < height; y++) {
      const groundTile = ground[y][x];
      const objectTile = objects[y][x];
      
      // Apenas tile 1 (parede) bloqueia
      const groundBlocked = TILE_TYPES[groundTile]?.blocked || false;
      const objectBlocked = objectTile > 0 && (TILE_TYPES[objectTile]?.blocked || false);
      
      blocked[x][y] = groundBlocked || objectBlocked;
    }
  }
  
  return blocked;
}

export const ARENA_BLOCKED = generateBlockedMatrix(ARENA_MAP.ground, ARENA_MAP.objects);
