import { Vector2 } from '../../../../shared/src/types';

// ============================================================================
// PATHFINDING - BFS SIMPLES PARA O MVP
// ============================================================================

interface QueueNode {
  pos: Vector2;
  path: Vector2[];
}

export function findNextStep(
  from: Vector2,
  to: Vector2,
  blocked: boolean[][],
  width: number,
  height: number
): Vector2 | null {
  // Se já está no destino
  if (from.x === to.x && from.y === to.y) {
    return null;
  }
  
  // BFS
  const visited = new Set<string>();
  const queue: QueueNode[] = [{ pos: from, path: [] }];
  visited.add(posKey(from));
  
  const directions = [
    { x: 0, y: -1 }, // cima
    { x: 0, y: 1 },  // baixo
    { x: -1, y: 0 }, // esquerda
    { x: 1, y: 0 },  // direita
  ];
  
  while (queue.length > 0) {
    const current = queue.shift()!;
    
    // Tentar cada direção
    for (const dir of directions) {
      const next: Vector2 = {
        x: current.pos.x + dir.x,
        y: current.pos.y + dir.y,
      };
      
      // Verificar limites
      if (next.x < 0 || next.x >= width || next.y < 0 || next.y >= height) {
        continue;
      }
      
      // Verificar se está bloqueado
      if (blocked[next.x][next.y]) {
        continue;
      }
      
      const key = posKey(next);
      if (visited.has(key)) {
        continue;
      }
      
      visited.add(key);
      const newPath = [...current.path, next];
      
      // Se chegou no destino
      if (next.x === to.x && next.y === to.y) {
        // Retornar primeiro passo
        return newPath[0] || null;
      }
      
      queue.push({ pos: next, path: newPath });
    }
  }
  
  // Não encontrou caminho
  return null;
}

function posKey(pos: Vector2): string {
  return `${pos.x},${pos.y}`;
}

export function manhattanDistance(a: Vector2, b: Vector2): number {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}
