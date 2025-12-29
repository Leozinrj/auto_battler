'use client';

import { useState, useEffect, useCallback } from 'react';
import '../bestiary-arena.css';

const MAP_WIDTH = 15;
const MAP_HEIGHT = 11;
const TILE_SIZE = 32;

// Tipos para o tile
interface TileObject {
  id: number;
  cropX?: number;
  cropY?: number;
  offsetX?: number;
  offsetY?: number;
}

interface Tile {
  ground: TileObject | null;
  objects: TileObject[];
}

// Criar mapa vazio
function createEmptyMap(): Tile[][] {
  return Array(MAP_HEIGHT).fill(null).map(() =>
    Array(MAP_WIDTH).fill(null).map(() => ({
      ground: null,
      objects: []
    }))
  );
}

// Sprites populares do Tibia para o editor
const SPRITE_CATEGORIES = {
  'Chão - Pedra': [351, 352, 353, 354, 355],
  'Chão - Grama': [102, 103, 104, 105, 106],
  'Chão - Terra': [231, 232, 233, 234],
  'Chão - Madeira': [405, 406, 407, 408],
  'Chão - Água': [618, 619, 620, 4608, 4609, 4610, 4611, 4612, 4613, 4614, 4615, 4616, 4617, 4618, 4619, 4620, 4621, 4622, 4623, 4624, 4625, 4626, 4627, 4628, 4629, 4630, 4631, 4632],
  'Água Animada': [4633, 4634, 4635, 4636, 4637, 4638, 4639, 4640, 4641, 4642, 4643, 4644],
  'Ponte': [12706, 12707, 12708],
  'Parede': [362, 373, 374, 376, 378, 379, 380, 382, 383, 384],
  'Parede Animada': [5715, 5717, 5719, 5721, 5726, 5557],
  'Decoração': [1792, 1793, 1794, 1795],
  'Tochas': [3994, 3995, 3996, 3997],
  'Itens': [2471, 2473, 2523, 2524, 2926, 3607],
  'Escadas': [1385, 1386, 1387, 1388, 1389, 1390, 1391, 1392, 1393, 1394, 1395, 1396, 1397, 1398, 1399, 1400],
  'Árvores': [2700, 2701, 2702, 2703, 2704, 2705, 2706, 2707, 2708, 2709],
  'Buracos': [469, 470, 471, 472, 473, 474],
};

export default function MapEditor() {
  const [map, setMap] = useState<Tile[][]>(createEmptyMap);
  const [selectedSprite, setSelectedSprite] = useState<TileObject | null>(null);
  const [isGroundMode, setIsGroundMode] = useState(true);
  const [currentCategory, setCurrentCategory] = useState<string>('Chão - Pedra');
  const [customSpriteId, setCustomSpriteId] = useState('');
  const [cropX, setCropX] = useState(0);
  const [cropY, setCropY] = useState(0);
  const [showGrid, setShowGrid] = useState(true);
  const [hoveredTile, setHoveredTile] = useState<{x: number, y: number} | null>(null);
  const [spriteSearch, setSpriteSearch] = useState('');
  const [selectedHero, setSelectedHero] = useState<'knight' | 'paladin'>('knight');

  // Colocar sprite no mapa
  const placeTile = useCallback((x: number, y: number) => {
    if (!selectedSprite) return;

    setMap(prev => {
      const newMap = prev.map(row => row.map(tile => ({ ...tile, objects: [...tile.objects] })));
      
      if (isGroundMode) {
        newMap[y][x].ground = { ...selectedSprite, cropX, cropY };
      } else {
        newMap[y][x].objects.push({ ...selectedSprite, cropX, cropY });
      }
      
      return newMap;
    });
  }, [selectedSprite, isGroundMode, cropX, cropY]);

  // Remover sprite do mapa
  const removeTile = useCallback((x: number, y: number, e: React.MouseEvent) => {
    e.preventDefault();
    
    setMap(prev => {
      const newMap = prev.map(row => row.map(tile => ({ ...tile, objects: [...tile.objects] })));
      
      if (e.shiftKey) {
        // Shift + Right Click = remove ground
        newMap[y][x].ground = null;
      } else {
        // Right Click = remove last object
        newMap[y][x].objects.pop();
      }
      
      return newMap;
    });
  }, []);

  // Selecionar sprite
  const selectSprite = (id: number) => {
    setSelectedSprite({ id });
    setCropX(0);
    setCropY(0);
  };

  // Adicionar sprite customizado
  const addCustomSprite = () => {
    const id = parseInt(customSpriteId);
    if (!isNaN(id) && id > 0) {
      setSelectedSprite({ id, cropX, cropY });
    }
  };

  // Testar mapa (salva no localStorage e abre o jogo)
  const playMap = () => {
    const tiles: any[] = [];
    
    for (let y = 0; y < MAP_HEIGHT; y++) {
      for (let x = 0; x < MAP_WIDTH; x++) {
        const tile = map[y][x];
        tiles.push({
          ground: tile.ground,
          objects: tile.objects
        });
      }
    }

    // Salvar no localStorage
    localStorage.setItem('customMap', JSON.stringify(tiles));
    localStorage.setItem('selectedHero', selectedHero);
    
    // Abrir jogo
    window.location.href = '/';
  };

  // Exportar mapa
  const exportMap = () => {
    const tiles: any[] = [];
    
    for (let y = 0; y < MAP_HEIGHT; y++) {
      for (let x = 0; x < MAP_WIDTH; x++) {
        const tile = map[y][x];
        tiles.push({
          ground: tile.ground,
          objects: tile.objects
        });
      }
    }

    const exported = `// Mapa exportado pelo Editor
// ${new Date().toLocaleString()}
const TILES = ${JSON.stringify(tiles, null, 2)};

export default TILES;`;

    // Download arquivo
    const blob = new Blob([exported], { type: 'text/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'map-tiles.ts';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Limpar mapa
  const clearMap = () => {
    if (confirm('Tem certeza que deseja limpar todo o mapa?')) {
      setMap(createEmptyMap());
    }
  };

  // Preencher com ground selecionado
  const fillWithGround = () => {
    if (!selectedSprite) return;
    
    setMap(prev => {
      const newMap = prev.map(row => row.map(tile => ({
        ...tile,
        ground: { ...selectedSprite, cropX, cropY },
        objects: [...tile.objects]
      })));
      return newMap;
    });
  };

  return (
    <div className="checkered w-full min-h-screen">
      <div className="flex flex-col lg:flex-row gap-4 p-4">
        
        {/* Painel Esquerdo - Sprites */}
        <div className="frame-4 surface-regular p-2 lg:w-80 lg:max-h-[90vh] overflow-y-auto">
          <h2 className="font-outlined-fill text-xl mb-2 text-center">🎨 Sprite Palette</h2>
          
          {/* Busca por ID */}
          <div className="frame-pressed-1 p-2 mb-2">
            <label className="pixel-font-14 text-whiteRegular block mb-1">Sprite ID:</label>
            <div className="flex gap-1">
              <input
                type="number"
                value={customSpriteId}
                onChange={(e) => setCustomSpriteId(e.target.value)}
                placeholder="Ex: 351"
                className="flex-1 px-2 py-1 bg-black text-white border border-gray-600 pixel-font-14"
              />
              <button
                onClick={addCustomSprite}
                className="frame-1-blue surface-blue px-2 py-1 pixel-font-14 text-white"
              >
                +
              </button>
            </div>
          </div>

          {/* Crop Controls */}
          <div className="frame-pressed-1 p-2 mb-2">
            <label className="pixel-font-14 text-whiteRegular block mb-1">Crop (para tiles 4x4):</label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="pixel-font-14 text-whiteDark">X:</span>
                <input
                  type="number"
                  min="0"
                  max="3"
                  value={cropX}
                  onChange={(e) => setCropX(parseInt(e.target.value) || 0)}
                  className="w-full px-2 py-1 bg-black text-white border border-gray-600 pixel-font-14"
                />
              </div>
              <div>
                <span className="pixel-font-14 text-whiteDark">Y:</span>
                <input
                  type="number"
                  min="0"
                  max="3"
                  value={cropY}
                  onChange={(e) => setCropY(parseInt(e.target.value) || 0)}
                  className="w-full px-2 py-1 bg-black text-white border border-gray-600 pixel-font-14"
                />
              </div>
            </div>
          </div>

          {/* Mode Toggle */}
          <div className="flex gap-2 mb-2">
            <button
              onClick={() => setIsGroundMode(true)}
              className={`flex-1 px-2 py-1 pixel-font-14 ${isGroundMode ? 'frame-pressed-1-green surface-green' : 'frame-1 surface-regular'}`}
            >
              🏠 Chão
            </button>
            <button
              onClick={() => setIsGroundMode(false)}
              className={`flex-1 px-2 py-1 pixel-font-14 ${!isGroundMode ? 'frame-pressed-1-blue surface-blue' : 'frame-1 surface-regular'}`}
            >
              📦 Objeto
            </button>
          </div>

          {/* Selected Sprite Preview */}
          {selectedSprite && (
            <div className="frame-2 surface-darker p-2 mb-2 text-center">
              <p className="pixel-font-14 text-whiteDark mb-1">Selecionado:</p>
              <div className="flex justify-center items-center gap-2">
                <div className={`sprite item id-${selectedSprite.id}`} style={{ transform: 'scale(2)', margin: '16px' }}>
                  <div className="viewport">
                    <img
                      alt={`Sprite ${selectedSprite.id}`}
                      data-cropped={cropX > 0 || cropY > 0 ? "true" : "false"}
                      className="spritesheet"
                      style={{ '--cropX': cropX, '--cropY': cropY } as React.CSSProperties}
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                        const parent = (e.target as HTMLElement).parentElement?.parentElement;
                        if (parent) {
                          parent.innerHTML += '<div style="color: #ff6666; font-size: 10px; text-align: center;">❌</div>';
                        }
                      }}
                    />
                  </div>
                </div>
                <span className="pixel-font-14 text-whiteRegular">ID: {selectedSprite.id}</span>
              </div>
            </div>
          )}

          {/* Categories */}
          <div className="space-y-2">
            {Object.entries(SPRITE_CATEGORIES).map(([category, sprites]) => (
              <div key={category}>
                <button
                  onClick={() => setCurrentCategory(currentCategory === category ? '' : category)}
                  className={`w-full text-left px-2 py-1 pixel-font-14 ${currentCategory === category ? 'frame-pressed-1 surface-darker' : 'frame-1 surface-regular'}`}
                >
                  {currentCategory === category ? '▼' : '▶'} {category}
                </button>
                
                {currentCategory === category && (
                  <div className="frame-pressed-1 surface-darker p-2 mt-1 grid grid-cols-4 gap-1">
                    {sprites.map(id => (
                      <button
                        key={id}
                        onClick={() => selectSprite(id)}
                        className={`relative p-1 ${selectedSprite?.id === id ? 'ring-2 ring-yellow-400' : ''}`}
                        title={`ID: ${id}`}
                      >
                        <div className={`sprite item id-${id}`}>
                          <div className="viewport">
                            <img
                              alt={`Sprite ${id}`}
                              className="spritesheet"
                            />
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Centro - Mapa */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="frame-4 surface-regular p-2 mb-2 flex flex-wrap gap-2 items-center">
            <button
              onClick={playMap}
              className="frame-1-green surface-green px-3 py-1 pixel-font-14 text-white font-bold"
            >
              ▶️ TESTAR
            </button>
            <div className="frame-pressed-1 px-2 py-1 flex items-center gap-2">
              <span className="pixel-font-14 text-whiteDark">Herói:</span>
              <select
                value={selectedHero}
                onChange={(e) => setSelectedHero(e.target.value as 'knight' | 'paladin')}
                className="bg-black text-white border border-gray-600 px-2 py-1 pixel-font-14"
              >
                <option value="knight">⚔️ Knight</option>
                <option value="paladin">🏹 Paladin</option>
              </select>
            </div>
            <button
              onClick={exportMap}
              className="frame-1-blue surface-blue px-3 py-1 pixel-font-14 text-white"
            >
              💾 Exportar
            </button>
            <button
              onClick={fillWithGround}
              disabled={!selectedSprite}
              className="frame-1 surface-regular px-3 py-1 pixel-font-14 text-white disabled:opacity-50"
            >
              🪣 Preencher
            </button>
            <button
              onClick={clearMap}
              className="frame-1 surface-regular px-3 py-1 pixel-font-14 text-white"
            >
              🗑️ Limpar
            </button>
            <label className="flex items-center gap-1 pixel-font-14 text-whiteRegular">
              <input
                type="checkbox"
                checked={showGrid}
                onChange={(e) => setShowGrid(e.target.checked)}
              />
              Grade
            </label>
            <span className="pixel-font-14 text-whiteDark ml-auto">
              {hoveredTile ? `X: ${hoveredTile.x}, Y: ${hoveredTile.y}` : 'Passe o mouse no mapa'}
            </span>
          </div>

          {/* Map Canvas */}
          <div className="frame-pressed-1 surface-darker p-2 overflow-auto">
            <div 
              className="relative mx-auto"
              style={{ 
                width: MAP_WIDTH * TILE_SIZE * 2, 
                height: MAP_HEIGHT * TILE_SIZE * 2,
                imageRendering: 'pixelated'
              }}
            >
              {/* Grid */}
              {showGrid && (
                <div 
                  className="absolute inset-0 pointer-events-none z-50"
                  style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                    backgroundSize: `${TILE_SIZE * 2}px ${TILE_SIZE * 2}px`
                  }}
                />
              )}

              {/* Tiles */}
              {map.map((row, y) =>
                row.map((tile, x) => (
                  <div
                    key={`${x}-${y}`}
                    className="absolute cursor-pointer hover:ring-2 hover:ring-yellow-400 hover:z-40"
                    style={{
                      left: x * TILE_SIZE * 2,
                      top: y * TILE_SIZE * 2,
                      width: TILE_SIZE * 2,
                      height: TILE_SIZE * 2,
                    }}
                    onClick={() => placeTile(x, y)}
                    onContextMenu={(e) => removeTile(x, y, e)}
                    onMouseEnter={() => setHoveredTile({ x, y })}
                    onMouseLeave={() => setHoveredTile(null)}
                  >
                    {/* Ground */}
                    {tile.ground && (
                      <div 
                        className={`sprite item id-${tile.ground.id} absolute`}
                        style={{ 
                          transform: 'scale(2)', 
                          transformOrigin: 'top left',
                          zIndex: 0 
                        }}
                      >
                        <div className="viewport">
                          <img
                            alt={`Ground ${tile.ground.id}`}
                            data-cropped={tile.ground.cropX || tile.ground.cropY ? "true" : "false"}
                            className="spritesheet"
                            style={{ 
                              '--cropX': tile.ground.cropX ?? 0, 
                              '--cropY': tile.ground.cropY ?? 0 
                            } as React.CSSProperties}
                          />
                        </div>
                      </div>
                    )}

                    {/* Objects */}
                    {tile.objects.map((obj, i) => (
                      <div 
                        key={i}
                        className={`sprite item id-${obj.id} absolute`}
                        style={{ 
                          transform: 'scale(2)', 
                          transformOrigin: 'top left',
                          zIndex: 10 + i 
                        }}
                      >
                        <div className="viewport">
                          <img
                            alt={`Object ${obj.id}`}
                            data-cropped={obj.cropX || obj.cropY ? "true" : "false"}
                            className="spritesheet"
                            style={{ 
                              '--cropX': obj.cropX ?? 0, 
                              '--cropY': obj.cropY ?? 0 
                            } as React.CSSProperties}
                          />
                        </div>
                      </div>
                    ))}

                    {/* Empty indicator */}
                    {!tile.ground && tile.objects.length === 0 && (
                      <div className="absolute inset-0 flex items-center justify-center text-gray-600 text-xs">
                        ·
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Instructions */}
          <div className="frame-4 surface-regular p-2 mt-2">
            <p className="pixel-font-14 text-whiteRegular">
              <strong>Instruções:</strong><br/>
              • <span className="text-green-400">Clique esquerdo</span> = Colocar sprite<br/>
              • <span className="text-red-400">Clique direito</span> = Remover último objeto<br/>
              • <span className="text-yellow-400">Shift + Clique direito</span> = Remover chão<br/>
              • Use <span className="text-blue-400">Chão/Objeto</span> para alternar o que está colocando<br/>
              • Use <span className="text-purple-400">Crop X/Y</span> para tiles 4x4 (0-3)
            </p>
          </div>
        </div>

        {/* Painel Direito - Info */}
        <div className="frame-4 surface-regular p-2 lg:w-64">
          <h2 className="font-outlined-fill text-xl mb-2 text-center">📋 Info</h2>
          
          <div className="frame-pressed-1 p-2 mb-2">
            <p className="pixel-font-14 text-whiteDark mb-1">Dimensões do Mapa:</p>
            <p className="pixel-font-14 text-whiteRegular">{MAP_WIDTH} x {MAP_HEIGHT} tiles</p>
          </div>

          <div className="frame-pressed-1 p-2 mb-2">
            <p className="pixel-font-14 text-whiteDark mb-1">Tile Atual:</p>
            {hoveredTile ? (
              <div>
                <p className="pixel-font-14 text-whiteRegular">Posição: ({hoveredTile.x}, {hoveredTile.y})</p>
                {map[hoveredTile.y][hoveredTile.x].ground && (
                  <p className="pixel-font-14 text-green-400">
                    Chão: ID {map[hoveredTile.y][hoveredTile.x].ground!.id}
                    {map[hoveredTile.y][hoveredTile.x].ground!.cropX !== undefined && 
                      ` (${map[hoveredTile.y][hoveredTile.x].ground!.cropX},${map[hoveredTile.y][hoveredTile.x].ground!.cropY})`
                    }
                  </p>
                )}
                {map[hoveredTile.y][hoveredTile.x].objects.length > 0 && (
                  <div>
                    <p className="pixel-font-14 text-blue-400">Objetos:</p>
                    {map[hoveredTile.y][hoveredTile.x].objects.map((obj, i) => (
                      <p key={i} className="pixel-font-14 text-whiteDark pl-2">
                        - ID {obj.id}
                        {obj.cropX !== undefined && ` (${obj.cropX},${obj.cropY})`}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <p className="pixel-font-14 text-whiteDark">Selecione um tile</p>
            )}
          </div>

          <div className="frame-pressed-1 p-2">
            <p className="pixel-font-14 text-whiteDark mb-1">Sprites Populares:</p>
            <ul className="pixel-font-14 text-whiteRegular space-y-1">
              <li>351-355: Pedra Sewer</li>
              <li>12706: Ponte</li>
              <li>4633-4644: Água Animada</li>
              <li>3994-3997: Tochas</li>
              <li>362, 373+: Paredes</li>
              <li>5715+: Paredes Animadas</li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
