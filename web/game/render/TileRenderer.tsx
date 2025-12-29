// ============================================================================
// TILE RENDERER - ESTILO BESTIARY ARENA
// Usa DIVs e CSS para renderizar sprites (igual ao original)
// ============================================================================

import React, { useMemo } from 'react';
import { GameState, EntityState } from '../types';

// Tamanho base do tile (32x32 pixels)
const TILE_SIZE = 32;
const MAP_WIDTH = 15;
const MAP_HEIGHT = 11;

// Mapa do Rookgaard Sewers (baseado no exemplo)
// Cada número representa um sprite ID da pasta ITEM
const GROUND_TILES: number[][] = [
  [353, 352, 351, 351, 351, 351, 351, 352, 352, 382, 373, 373, 373, 373, 373],
  [352, 351, 12706, 12706, 12706, 12706, 12706, 353, 352, 354, 355, 354, 352, 352, 352],
  [351, 12706, 12706, 12706, 12706, 12706, 12706, 351, 351, 354, 354, 383, 374, 374, 384],
  [351, 12706, 351, 351, 353, 351, 12706, 12706, 12706, 351, 351, 382, 378, 5721, 380],
  [12706, 12706, 352, 355, 351, 352, 351, 12706, 351, 354, 354, 352, 376, 362, 362],
  [12706, 12706, 353, 351, 351, 351, 5770, 5770, 5770, 352, 351, 351, 376, 5715, 362],
  [351, 12706, 352, 354, 353, 352, 351, 12706, 351, 351, 351, 351, 379, 5726, 5719],
  [351, 351, 351, 351, 351, 351, 351, 12706, 12706, 12706, 12706, 12706, 362, 5715, 362],
  [351, 351, 351, 351, 12706, 12706, 12706, 4614, 12706, 351, 351, 362, 362, 5717, 362],
  [353, 352, 351, 351, 351, 355, 355, 354, 353, 352, 352, 382, 373, 373, 373],
  [353, 352, 354, 351, 351, 351, 351, 353, 352, 352, 351, 354, 352, 352, 352],
];

// Tiles que bloqueiam (água/parede)
const BLOCKED_TILES = [373, 374, 376, 378, 379, 380, 382, 383, 384, 362, 5715, 5717, 5719, 5721, 5726];

// Objetos decorativos sobre os tiles
const OBJECT_TILES: { x: number; y: number; id: number }[] = [
  { x: 0, y: 0, id: 3994 },
  { x: 1, y: 0, id: 4644 },
  { x: 2, y: 0, id: 4635 },
  { x: 3, y: 0, id: 4635 },
  { x: 4, y: 0, id: 4635 },
  { x: 5, y: 0, id: 4635 },
  { x: 6, y: 0, id: 4635 },
  { x: 7, y: 0, id: 4643 },
  { x: 8, y: 0, id: 2926 },
  { x: 10, y: 0, id: 5557 },
  { x: 11, y: 0, id: 5557 },
  { x: 12, y: 0, id: 5557 },
  // ... mais objetos podem ser adicionados
];

interface TileRendererProps {
  gameState: GameState | null;
  zoomFactor?: number;
}

export function TileRenderer({ gameState, zoomFactor = 2 }: TileRendererProps) {
  // Renderizar tiles do mapa
  const tiles = useMemo(() => {
    const result: JSX.Element[] = [];
    
    for (let y = 0; y < MAP_HEIGHT; y++) {
      for (let x = 0; x < MAP_WIDTH; x++) {
        const tileId = GROUND_TILES[y]?.[x] || 351;
        const index = y * MAP_WIDTH + x;
        const zIndex = x * 2 + y;
        
        result.push(
          <div
            key={`tile-${index}`}
            id={`tile-index-${index}`}
            className="pointer-events-none absolute"
            style={{
              zIndex,
              right: `calc(${(MAP_WIDTH - 1 - x) * TILE_SIZE}px * var(--zoomFactor))`,
              bottom: `calc(${(MAP_HEIGHT - 1 - y) * TILE_SIZE}px * var(--zoomFactor))`,
              width: `calc(${TILE_SIZE}px * var(--zoomFactor))`,
              height: `calc(${TILE_SIZE}px * var(--zoomFactor))`,
            }}
          >
            <div className="sprite item relative" style={{ zIndex: 0 }}>
              <div className="viewport">
                <img
                  alt={String(tileId)}
                  src={`/assets/ITEM/${tileId}.png`}
                  className="pixelated absolute bottom-0 right-0"
                  style={{
                    width: `calc(${TILE_SIZE}px * var(--zoomFactor))`,
                    height: `calc(${TILE_SIZE}px * var(--zoomFactor))`,
                    imageRendering: 'pixelated',
                  }}
                  onError={(e) => {
                    // Fallback para tile padrão se não encontrar
                    (e.target as HTMLImageElement).src = '/assets/ITEM/351.png';
                  }}
                />
              </div>
            </div>
          </div>
        );
      }
    }
    
    return result;
  }, []);

  // Renderizar entidades (criaturas)
  const entities = useMemo(() => {
    if (!gameState?.entities) return null;
    
    return gameState.entities
      .filter(e => e.alive)
      .sort((a, b) => a.pos.y - b.pos.y)
      .map((entity, idx) => (
        <EntitySprite key={entity.id} entity={entity} zoomFactor={zoomFactor} />
      ));
  }, [gameState?.entities, zoomFactor]);

  return (
    <div
      id="viewport"
      className="responsive-zoom-factor overflow-hidden"
      style={{
        '--zoomFactor': zoomFactor,
      } as React.CSSProperties}
    >
      <div
        className="relative z-0 select-none"
        style={{
          width: `calc(${MAP_WIDTH * TILE_SIZE}px * var(--zoomFactor))`,
          height: `calc(${MAP_HEIGHT * TILE_SIZE}px * var(--zoomFactor))`,
        }}
      >
        {/* Background scene com tiles */}
        <div id="background-scene">
          <div id="tiles">
            {tiles}
          </div>
        </div>
        
        {/* Entidades (criaturas) */}
        {entities}
      </div>
    </div>
  );
}

// ============================================================================
// ENTITY SPRITE - Sprite de criatura animada
// ============================================================================

interface EntitySpriteProps {
  entity: EntityState;
  zoomFactor: number;
}

function EntitySprite({ entity, zoomFactor }: EntitySpriteProps) {
  // Mapear creatureId para outfit sprite
  const outfitId = getOutfitId(entity.creatureId);
  const direction = 'south'; // Pode ser calculado baseado no movimento
  
  const zIndex = 1000 + entity.pos.y * MAP_WIDTH + entity.pos.x;
  
  return (
    <>
      {/* Label com nome e HP */}
      <div
        className="pointer-events-none absolute flex flex-col items-center"
        style={{
          position: 'absolute',
          userSelect: 'none',
          bottom: `calc(${(MAP_HEIGHT - entity.pos.y) * TILE_SIZE + 16}px * var(--zoomFactor))`,
          right: `calc(${(MAP_WIDTH - 1 - entity.pos.x) * TILE_SIZE}px * var(--zoomFactor))`,
          zIndex: zIndex + 10000,
          transform: `translateX(calc(50% - (16px * var(--zoomFactor))))`,
        }}
      >
        {/* Nome */}
        <span
          className="select-none text-center font-bold text-white"
          style={{
            fontSize: `calc(12px * var(--zoomFactor))`,
            textShadow: '1px 1px 2px black, -1px -1px 2px black, 1px -1px 2px black, -1px 1px 2px black',
          }}
        >
          {entity.creatureId === 'knight' ? 'Knight' : 'Paladin'}
        </span>
        
        {/* HP Bar */}
        <div
          className="border border-black bg-black"
          style={{
            width: `calc(${Math.max(24, entity.creatureId.length * 6)}px * var(--zoomFactor))`,
            height: `calc(4px * var(--zoomFactor))`,
          }}
        >
          <div
            className="h-full transition-all duration-200"
            style={{
              width: `${(entity.hp / entity.hpMax) * 100}%`,
              backgroundColor: entity.hp > entity.hpMax * 0.5 ? '#22ff22' :
                              entity.hp > entity.hpMax * 0.25 ? '#ffff00' : '#ff6666',
            }}
          />
        </div>
      </div>
      
      {/* Sprite da criatura */}
      <div
        className="absolute touch-none"
        style={{
          bottom: `calc(${(MAP_HEIGHT - 1 - entity.pos.y) * TILE_SIZE}px * var(--zoomFactor))`,
          right: `calc(${(MAP_WIDTH - 1 - entity.pos.x) * TILE_SIZE}px * var(--zoomFactor))`,
          zIndex,
          width: `calc(${TILE_SIZE}px * var(--zoomFactor))`,
          height: `calc(${TILE_SIZE}px * var(--zoomFactor))`,
        }}
      >
        <div
          className="sprite outfit pointer-events-none absolute bottom-0 right-0 select-none"
          style={{
            width: `calc(${TILE_SIZE}px * var(--zoomFactor))`,
            height: `calc(${TILE_SIZE}px * var(--zoomFactor))`,
          }}
        >
          <img
            alt={entity.creatureId}
            src={`/assets/OUTFIT/${outfitId}-idle.png`}
            className="pixelated"
            style={{
              width: `calc(${TILE_SIZE}px * var(--zoomFactor))`,
              height: `calc(${TILE_SIZE}px * var(--zoomFactor))`,
              imageRendering: 'pixelated',
            }}
            onError={(e) => {
              // Fallback para sprite padrão
              (e.target as HTMLImageElement).src = '/assets/OUTFIT/21-idle.png';
            }}
          />
        </div>
        
        {/* Indicador de time */}
        <div
          className="absolute rounded-full border border-black"
          style={{
            width: `calc(8px * var(--zoomFactor))`,
            height: `calc(8px * var(--zoomFactor))`,
            top: `calc(2px * var(--zoomFactor))`,
            right: `calc(2px * var(--zoomFactor))`,
            backgroundColor: entity.team === 'A' ? '#4a9eff' : '#ff4a4a',
          }}
        />
      </div>
    </>
  );
}

// Mapear criatura para outfit ID
function getOutfitId(creatureId: string): number {
  switch (creatureId) {
    case 'knight':
      return 21; // Knight outfit
    case 'paladin':
      return 64; // Paladin outfit  
    default:
      return 21;
  }
}

export default TileRenderer;
