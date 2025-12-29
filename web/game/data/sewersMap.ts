/**
 * Mapa "Rookgaard Sewers" extraído do Bestiary Arena
 * Grid: 15 colunas x 11 linhas (165 tiles, índices 0-164)
 * 
 * Posicionamento:
 * - right: 448px = coluna 0, 416px = coluna 1, ... 0px = coluna 14
 * - bottom: 320px = linha 0, 288px = linha 1, ... 0px = linha 10
 * 
 * Fórmula: tile_index = row * 15 + col
 */

// Tipos para os dados do mapa
export interface GroundTile {
  id: number;
  cropX: number;
  cropY: number;
}

export interface TileObject {
  id: number;
  cropX: number;
  cropY: number;
  offsetRight?: number;  // Offset adicional em pixels (para objetos deslocados)
  offsetBottom?: number;
}

export interface TileData {
  ground: GroundTile;
  objects: TileObject[];
}

// Dimensões do mapa
export const MAP_WIDTH = 15;
export const MAP_HEIGHT = 11;
export const TILE_SIZE = 32;

// ========================================
// DADOS DO GROUND (CHÃO) - 11 linhas x 15 colunas
// Cada entrada: { id, cropX, cropY }
// ========================================
export const GROUND_TILES: GroundTile[][] = [
  // Linha 0 (bottom: 320px) - tiles 0-14
  [
    { id: 353, cropX: 1, cropY: 0 },  // tile 0
    { id: 352, cropX: 2, cropY: 0 },  // tile 1
    { id: 351, cropX: 1, cropY: 0 },  // tile 2
    { id: 351, cropX: 2, cropY: 0 },  // tile 3
    { id: 351, cropX: 3, cropY: 0 },  // tile 4
    { id: 351, cropX: 0, cropY: 0 },  // tile 5
    { id: 351, cropX: 1, cropY: 0 },  // tile 6
    { id: 352, cropX: 2, cropY: 1 },  // tile 7
    { id: 352, cropX: 1, cropY: 0 },  // tile 8
    { id: 382, cropX: 0, cropY: 0 },  // tile 9
    { id: 373, cropX: 0, cropY: 0 },  // tile 10
    { id: 373, cropX: 1, cropY: 0 },  // tile 11
    { id: 373, cropX: 2, cropY: 0 },  // tile 12
    { id: 373, cropX: 3, cropY: 0 },  // tile 13
    { id: 373, cropX: 0, cropY: 0 },  // tile 14
  ],
  // Linha 1 (bottom: 288px) - tiles 15-29
  [
    { id: 352, cropX: 3, cropY: 1 },  // tile 15
    { id: 351, cropX: 0, cropY: 1 },  // tile 16
    { id: 12706, cropX: 0, cropY: 0 }, // tile 17
    { id: 12706, cropX: 0, cropY: 0 }, // tile 18
    { id: 12706, cropX: 0, cropY: 0 }, // tile 19
    { id: 12706, cropX: 0, cropY: 0 }, // tile 20
    { id: 12706, cropX: 0, cropY: 0 }, // tile 21
    { id: 353, cropX: 0, cropY: 1 },  // tile 22
    { id: 352, cropX: 3, cropY: 1 },  // tile 23
    { id: 354, cropX: 2, cropY: 1 },  // tile 24
    { id: 355, cropX: 3, cropY: 1 },  // tile 25
    { id: 354, cropX: 2, cropY: 3 },  // tile 26
    { id: 352, cropX: 3, cropY: 1 },  // tile 27
    { id: 352, cropX: 0, cropY: 1 },  // tile 28
    { id: 352, cropX: 1, cropY: 1 },  // tile 29
  ],
  // Linha 2 (bottom: 256px) - tiles 30-44
  [
    { id: 351, cropX: 3, cropY: 2 },  // tile 30
    { id: 12706, cropX: 0, cropY: 0 }, // tile 31
    { id: 12706, cropX: 0, cropY: 0 }, // tile 32
    { id: 12706, cropX: 0, cropY: 0 }, // tile 33
    { id: 12706, cropX: 0, cropY: 0 }, // tile 34
    { id: 12706, cropX: 0, cropY: 0 }, // tile 35
    { id: 12706, cropX: 0, cropY: 0 }, // tile 36
    { id: 351, cropX: 2, cropY: 2 },  // tile 37
    { id: 351, cropX: 3, cropY: 2 },  // tile 38
    { id: 354, cropX: 2, cropY: 2 },  // tile 39
    { id: 354, cropX: 2, cropY: 3 },  // tile 40
    { id: 383, cropX: 0, cropY: 0 },  // tile 41
    { id: 374, cropX: 0, cropY: 0 },  // tile 42
    { id: 374, cropX: 0, cropY: 0 },  // tile 43
    { id: 384, cropX: 0, cropY: 0 },  // tile 44
  ],
  // Linha 3 (bottom: 224px) - tiles 45-59
  [
    { id: 351, cropX: 3, cropY: 3 },  // tile 45
    { id: 12706, cropX: 0, cropY: 0 }, // tile 46
    { id: 351, cropX: 1, cropY: 3 },  // tile 47
    { id: 351, cropX: 2, cropY: 3 },  // tile 48
    { id: 351, cropX: 3, cropY: 3 },  // tile 49
    { id: 353, cropX: 2, cropY: 3 },  // tile 50
    { id: 351, cropX: 1, cropY: 3 },  // tile 51
    { id: 12706, cropX: 0, cropY: 0 }, // tile 52
    { id: 12706, cropX: 0, cropY: 0 }, // tile 53
    { id: 351, cropX: 0, cropY: 3 },  // tile 54
    { id: 351, cropX: 1, cropY: 3 },  // tile 55
    { id: 382, cropX: 0, cropY: 0 },  // tile 56
    { id: 378, cropX: 0, cropY: 0 },  // tile 57
    { id: 5721, cropX: 0, cropY: 0 }, // tile 58
    { id: 380, cropX: 0, cropY: 0 },  // tile 59
  ],
  // Linha 4 (bottom: 192px) - tiles 60-74
  [
    { id: 12706, cropX: 0, cropY: 0 }, // tile 60
    { id: 12706, cropX: 0, cropY: 0 }, // tile 61
    { id: 352, cropX: 3, cropY: 0 },  // tile 62
    { id: 355, cropX: 2, cropY: 2 },  // tile 63
    { id: 351, cropX: 3, cropY: 0 },  // tile 64
    { id: 352, cropX: 2, cropY: 0 },  // tile 65
    { id: 351, cropX: 1, cropY: 0 },  // tile 66
    { id: 12706, cropX: 0, cropY: 0 }, // tile 67
    { id: 351, cropX: 3, cropY: 0 },  // tile 68
    { id: 352, cropX: 2, cropY: 0 },  // tile 69
    { id: 352, cropX: 3, cropY: 0 },  // tile 70
    { id: 351, cropX: 2, cropY: 0 },  // tile 71
    { id: 376, cropX: 0, cropY: 0 },  // tile 72
    { id: 362, cropX: 0, cropY: 0 },  // tile 73
    { id: 362, cropX: 0, cropY: 0 },  // tile 74
  ],
  // Linha 5 (bottom: 160px) - tiles 75-89
  [
    { id: 12706, cropX: 0, cropY: 0 }, // tile 75
    { id: 12706, cropX: 0, cropY: 0 }, // tile 76
    { id: 353, cropX: 3, cropY: 1 },  // tile 77
    { id: 351, cropX: 0, cropY: 1 },  // tile 78
    { id: 354, cropX: 1, cropY: 1 },  // tile 79
    { id: 351, cropX: 0, cropY: 3 },  // tile 80
    { id: 5770, cropX: 0, cropY: 0 }, // tile 81
    { id: 5770, cropX: 0, cropY: 0 }, // tile 82
    { id: 5770, cropX: 0, cropY: 0 }, // tile 83
    { id: 352, cropX: 2, cropY: 1 },  // tile 84
    { id: 351, cropX: 1, cropY: 1 },  // tile 85
    { id: 351, cropX: 0, cropY: 1 },  // tile 86
    { id: 376, cropX: 0, cropY: 0 },  // tile 87
    { id: 5715, cropX: 0, cropY: 0 }, // tile 88
    { id: 362, cropX: 0, cropY: 0 },  // tile 89
  ],
  // Linha 6 (bottom: 128px) - tiles 90-104
  [
    { id: 351, cropX: 3, cropY: 2 },  // tile 90
    { id: 12706, cropX: 0, cropY: 0 }, // tile 91
    { id: 352, cropX: 3, cropY: 2 },  // tile 92
    { id: 354, cropX: 0, cropY: 2 },  // tile 93
    { id: 353, cropX: 1, cropY: 2 },  // tile 94
    { id: 352, cropX: 2, cropY: 2 },  // tile 95
    { id: 351, cropX: 1, cropY: 2 },  // tile 96
    { id: 12706, cropX: 0, cropY: 0 }, // tile 97
    { id: 351, cropX: 3, cropY: 2 },  // tile 98
    { id: 351, cropX: 0, cropY: 2 },  // tile 99
    { id: 351, cropX: 1, cropY: 2 },  // tile 100
    { id: 351, cropX: 0, cropY: 0 },  // tile 101
    { id: 379, cropX: 0, cropY: 0 },  // tile 102
    { id: 5726, cropX: 0, cropY: 0 }, // tile 103
    { id: 5719, cropX: 0, cropY: 0 }, // tile 104
  ],
  // Linha 7 (bottom: 96px) - tiles 105-119
  [
    { id: 351, cropX: 3, cropY: 3 },  // tile 105
    { id: 351, cropX: 0, cropY: 3 },  // tile 106
    { id: 351, cropX: 3, cropY: 3 },  // tile 107
    { id: 353, cropX: 0, cropY: 3 },  // tile 108
    { id: 351, cropX: 2, cropY: 2 },  // tile 109
    { id: 351, cropX: 0, cropY: 3 },  // tile 110
    { id: 351, cropX: 1, cropY: 3 },  // tile 111
    { id: 12706, cropX: 0, cropY: 0 }, // tile 112
    { id: 12706, cropX: 0, cropY: 0 }, // tile 113
    { id: 12706, cropX: 0, cropY: 0 }, // tile 114
    { id: 12706, cropX: 0, cropY: 0 }, // tile 115
    { id: 12706, cropX: 0, cropY: 0 }, // tile 116
    { id: 362, cropX: 0, cropY: 0 },  // tile 117
    { id: 5715, cropX: 0, cropY: 0 }, // tile 118
    { id: 362, cropX: 0, cropY: 0 },  // tile 119
  ],
  // Linha 8 (bottom: 64px) - tiles 120-134
  [
    { id: 351, cropX: 3, cropY: 0 },  // tile 120
    { id: 351, cropX: 0, cropY: 0 },  // tile 121
    { id: 351, cropX: 1, cropY: 0 },  // tile 122
    { id: 351, cropX: 2, cropY: 0 },  // tile 123
    { id: 12706, cropX: 0, cropY: 0 }, // tile 124
    { id: 12706, cropX: 0, cropY: 0 }, // tile 125
    { id: 12706, cropX: 0, cropY: 0 }, // tile 126
    { id: 12706, cropX: 0, cropY: 0 }, // tile 127
    { id: 4614, cropX: 0, cropY: 0 }, // tile 128
    { id: 12706, cropX: 0, cropY: 0 }, // tile 129
    { id: 351, cropX: 1, cropY: 0 },  // tile 130
    { id: 351, cropX: 0, cropY: 0 },  // tile 131
    { id: 362, cropX: 0, cropY: 0 },  // tile 132
    { id: 362, cropX: 0, cropY: 0 },  // tile 133
    { id: 5717, cropX: 0, cropY: 0 }, // tile 134
  ],
  // Linha 9 (bottom: 32px) - tiles 135-149
  [
    { id: 353, cropX: 1, cropY: 1 },  // tile 135
    { id: 351, cropX: 0, cropY: 1 },  // tile 136
    { id: 351, cropX: 1, cropY: 1 },  // tile 137
    { id: 351, cropX: 2, cropY: 1 },  // tile 138
    { id: 351, cropX: 3, cropY: 1 },  // tile 139
    { id: 355, cropX: 2, cropY: 1 },  // tile 140
    { id: 355, cropX: 3, cropY: 1 },  // tile 141
    { id: 354, cropX: 2, cropY: 3 },  // tile 142
    { id: 353, cropX: 1, cropY: 1 },  // tile 143
    { id: 352, cropX: 2, cropY: 1 },  // tile 144
    { id: 352, cropX: 3, cropY: 1 },  // tile 145
    { id: 382, cropX: 0, cropY: 0 },  // tile 146
    { id: 373, cropX: 1, cropY: 0 },  // tile 147
    { id: 373, cropX: 2, cropY: 0 },  // tile 148
    { id: 373, cropX: 3, cropY: 0 },  // tile 149
  ],
  // Linha 10 (bottom: 0px) - tiles 150-164
  [
    { id: 353, cropX: 1, cropY: 2 },  // tile 150
    { id: 352, cropX: 2, cropY: 2 },  // tile 151
    { id: 354, cropX: 2, cropY: 3 },  // tile 152
    { id: 351, cropX: 2, cropY: 2 },  // tile 153
    { id: 351, cropX: 3, cropY: 2 },  // tile 154
    { id: 351, cropX: 0, cropY: 2 },  // tile 155
    { id: 351, cropX: 1, cropY: 2 },  // tile 156
    { id: 353, cropX: 3, cropY: 2 },  // tile 157
    { id: 352, cropX: 1, cropY: 2 },  // tile 158
    { id: 352, cropX: 2, cropY: 2 },  // tile 159
    { id: 351, cropX: 1, cropY: 2 },  // tile 160
    { id: 354, cropX: 0, cropY: 2 },  // tile 161
    { id: 352, cropX: 1, cropY: 2 },  // tile 162
    { id: 352, cropX: 2, cropY: 2 },  // tile 163
    { id: 352, cropX: 3, cropY: 2 },  // tile 164
  ],
];

// ========================================
// OBJETOS POR TILE
// Cada entrada é um array de objetos no tile (pode ter 0, 1 ou mais)
// ========================================
export const TILE_OBJECTS: Record<number, TileObject[]> = {
  // Linha 0 (tiles 0-14)
  0: [{ id: 3994, cropX: 0, cropY: 0 }],
  1: [{ id: 4644, cropX: 0, cropY: 0 }],
  2: [{ id: 4635, cropX: 2, cropY: 0 }],
  3: [{ id: 4635, cropX: 0, cropY: 0 }],
  4: [{ id: 4635, cropX: 1, cropY: 0 }],
  5: [{ id: 4635, cropX: 2, cropY: 0 }],
  6: [{ id: 4635, cropX: 0, cropY: 0 }],
  7: [{ id: 4643, cropX: 0, cropY: 0 }],
  8: [{ id: 2926, cropX: 0, cropY: 0 }],
  // tile 9 - sem objetos
  10: [{ id: 5557, cropX: 1, cropY: 0 }],
  11: [{ id: 5557, cropX: 2, cropY: 0 }],
  12: [{ id: 5557, cropX: 2, cropY: 0 }],
  // tiles 13, 14 - sem objetos

  // Linha 1 (tiles 15-29)
  15: [{ id: 4644, cropX: 0, cropY: 0 }],
  16: [{ id: 4640, cropX: 0, cropY: 0 }],
  // tiles 17-21 - sem objetos
  22: [{ id: 4636, cropX: 0, cropY: 0 }],
  // tile 23 - sem objetos
  24: [{ id: 3996, cropX: 0, cropY: 0 }],
  25: [{ id: 3995, cropX: 0, cropY: 0 }],
  // tile 26 - sem objetos
  27: [{ id: 2524, cropX: 0, cropY: 0 }],
  28: [
    { id: 2473, cropX: 0, cropY: 0 },
    { id: 2523, cropX: 0, cropY: 0, offsetRight: 8, offsetBottom: 8 },
  ],
  29: [
    { id: 2471, cropX: 0, cropY: 0 },
    { id: 2471, cropX: 0, cropY: 0, offsetRight: 8, offsetBottom: 8 },
  ],

  // Linha 2 (tiles 30-44)
  30: [{ id: 4634, cropX: 0, cropY: 0 }],
  // tiles 31-36 - sem objetos
  37: [{ id: 4639, cropX: 0, cropY: 0 }],
  38: [{ id: 4635, cropX: 0, cropY: 0 }],
  39: [{ id: 4643, cropX: 0, cropY: 0 }],
  // tiles 40-44 - sem objetos

  // Linha 3 (tiles 45-59)
  45: [{ id: 4640, cropX: 0, cropY: 0 }],
  // tile 46 - sem objetos
  47: [{ id: 4637, cropX: 0, cropY: 0 }],
  48: [
    { id: 4633, cropX: 0, cropY: 0 },
    { id: 1792, cropX: 0, cropY: 0 },
  ],
  49: [
    { id: 4633, cropX: 1, cropY: 0 },
    { id: 1793, cropX: 0, cropY: 0 },
  ],
  50: [
    { id: 4633, cropX: 0, cropY: 0 },
    { id: 4633, cropX: 2, cropY: 0 },
  ],
  51: [{ id: 4638, cropX: 0, cropY: 0 }],
  // tiles 52-53 - sem objetos
  54: [{ id: 4636, cropX: 0, cropY: 0 }],
  // tiles 55-59 - sem objetos

  // Linha 4 (tiles 60-74)
  // tiles 60-61 - sem objetos
  62: [{ id: 4636, cropX: 0, cropY: 0 }],
  // tiles 63-64 - sem objetos
  65: [{ id: 2773, cropX: 0, cropY: 0 }],
  66: [{ id: 4634, cropX: 0, cropY: 0 }],
  // tile 67 - sem objetos
  68: [{ id: 4637, cropX: 0, cropY: 0 }],
  69: [{ id: 4641, cropX: 0, cropY: 0 }],
  // tile 70 - sem objetos
  71: [{ id: 2773, cropX: 0, cropY: 0 }],
  // tiles 72-74 - sem objetos

  // Linha 5 (tiles 75-89)
  // tiles 75-76 - sem objetos
  77: [{ id: 4636, cropX: 0, cropY: 1 }],
  // tile 78 - sem objetos
  79: [{ id: 1948, cropX: 0, cropY: 0 }],
  // tiles 80-89 - sem objetos

  // Linha 6 (tiles 90-104)
  90: [{ id: 4638, cropX: 0, cropY: 0 }],
  // tile 91 - sem objetos
  92: [{ id: 4636, cropX: 0, cropY: 2 }],
  // tiles 93-94 - sem objetos
  95: [{ id: 3996, cropX: 0, cropY: 0 }],
  96: [{ id: 4634, cropX: 0, cropY: 0 }],
  // tile 97 - sem objetos
  98: [{ id: 4639, cropX: 0, cropY: 0 }],
  99: [{ id: 4635, cropX: 2, cropY: 0 }],
  100: [{ id: 4635, cropX: 0, cropY: 0 }],
  101: [
    { id: 4635, cropX: 0, cropY: 0 },
    { id: 5642, cropX: 0, cropY: 0 },
  ],
  // tiles 102-104 - sem objetos

  // Linha 7 (tiles 105-119)
  105: [
    { id: 4634, cropX: 0, cropY: 0 },
    { id: 4634, cropX: 0, cropY: 2 },
  ],
  106: [{ id: 4637, cropX: 0, cropY: 0 }],
  107: [
    { id: 4641, cropX: 0, cropY: 0 },
    { id: 2113, cropX: 0, cropY: 0 },
  ],
  108: [
    { id: 4644, cropX: 0, cropY: 0 },
    { id: 1878, cropX: 0, cropY: 0 },
  ],
  109: [{ id: 4635, cropX: 1, cropY: 0 }],
  110: [{ id: 4635, cropX: 2, cropY: 0 }],
  111: [{ id: 4640, cropX: 0, cropY: 0 }],
  // tiles 112-115 - sem objetos
  116: [{ id: 5640, cropX: 0, cropY: 0 }],
  // tiles 117-119 - sem objetos

  // Linha 8 (tiles 120-134)
  120: [{ id: 4634, cropX: 0, cropY: 0 }],
  121: [{ id: 4639, cropX: 0, cropY: 0 }],
  122: [{ id: 4635, cropX: 1, cropY: 0 }],
  123: [{ id: 4640, cropX: 0, cropY: 0 }],
  // tiles 124-129 - sem objetos
  130: [{ id: 4637, cropX: 0, cropY: 0 }],
  131: [
    { id: 4633, cropX: 0, cropY: 0 },
    { id: 5640, cropX: 0, cropY: 0 },
  ],
  // tiles 132-134 - sem objetos

  // Linha 9 (tiles 135-149)
  135: [{ id: 4642, cropX: 0, cropY: 0 }],
  136: [{ id: 4633, cropX: 0, cropY: 0 }],
  137: [{ id: 4633, cropX: 1, cropY: 0 }],
  138: [{ id: 4633, cropX: 2, cropY: 0 }],
  139: [{ id: 4633, cropX: 0, cropY: 0 }],
  140: [{ id: 4633, cropX: 1, cropY: 0 }],
  141: [{ id: 4633, cropX: 2, cropY: 0 }],
  142: [{ id: 4633, cropX: 0, cropY: 0 }],
  143: [{ id: 4633, cropX: 1, cropY: 0 }],
  144: [{ id: 4633, cropX: 2, cropY: 0 }],
  145: [
    { id: 4641, cropX: 0, cropY: 0 },
    { id: 2925, cropX: 0, cropY: 0 },
  ],
  // tile 146 - sem objetos
  147: [{ id: 5557, cropX: 0, cropY: 0 }],
  148: [{ id: 5557, cropX: 1, cropY: 0 }],
  // tile 149 - sem objetos

  // Linha 10 (tiles 150-164)
  150: [{ id: 3994, cropX: 0, cropY: 0 }],
  151: [{ id: 3995, cropX: 0, cropY: 0 }],
  // tile 152 - sem objetos
  // tile 153 - sem objetos
  // tile 154 - sem objetos
  // tile 155 - sem objetos
  156: [{ id: 3995, cropX: 0, cropY: 0 }],
  // tile 157 - sem objetos
  // tile 158 - sem objetos
  159: [{ id: 3607, cropX: 0, cropY: 0 }],
  // tile 160 - sem objetos
  // tile 161 - sem objetos
  // tile 162 - sem objetos
  163: [{ id: 3996, cropX: 0, cropY: 0 }],
  // tile 164 - sem objetos
};

// ========================================
// FUNÇÕES AUXILIARES
// ========================================

/**
 * Converte índice linear para coordenadas (row, col)
 */
export function indexToCoords(index: number): { row: number; col: number } {
  return {
    row: Math.floor(index / MAP_WIDTH),
    col: index % MAP_WIDTH,
  };
}

/**
 * Converte coordenadas (row, col) para índice linear
 */
export function coordsToIndex(row: number, col: number): number {
  return row * MAP_WIDTH + col;
}

/**
 * Obtém dados completos de um tile pelo índice
 */
export function getTileData(index: number): TileData | null {
  const { row, col } = indexToCoords(index);
  
  if (row < 0 || row >= MAP_HEIGHT || col < 0 || col >= MAP_WIDTH) {
    return null;
  }
  
  return {
    ground: GROUND_TILES[row][col],
    objects: TILE_OBJECTS[index] || [],
  };
}

/**
 * Obtém dados completos de um tile pelas coordenadas
 */
export function getTileDataByCoords(row: number, col: number): TileData | null {
  return getTileData(coordsToIndex(row, col));
}

/**
 * Calcula a posição em pixels de um tile (sistema Bestiary Arena)
 * right: 448 - col * 32
 * bottom: 320 - row * 32
 */
export function getTilePosition(row: number, col: number): { right: number; bottom: number } {
  return {
    right: (MAP_WIDTH - 1 - col) * TILE_SIZE,
    bottom: (MAP_HEIGHT - 1 - row) * TILE_SIZE,
  };
}

/**
 * Verifica se um tile é "vazio" (água/buraco - id 12706)
 */
export function isVoidTile(row: number, col: number): boolean {
  if (row < 0 || row >= MAP_HEIGHT || col < 0 || col >= MAP_WIDTH) {
    return true;
  }
  return GROUND_TILES[row][col].id === 12706;
}

/**
 * Obtém todos os tiles caminháveis (não-vazios)
 */
export function getWalkableTiles(): number[] {
  const walkable: number[] = [];
  for (let row = 0; row < MAP_HEIGHT; row++) {
    for (let col = 0; col < MAP_WIDTH; col++) {
      if (!isVoidTile(row, col)) {
        walkable.push(coordsToIndex(row, col));
      }
    }
  }
  return walkable;
}

// Mapa de nome para referência
export const MAP_NAME = "Rookgaard Sewers";
export const MAP_ID = "sewers";
