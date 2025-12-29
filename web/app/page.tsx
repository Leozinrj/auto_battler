'use client';

import { useEffect, useState, useRef } from 'react';
import { GameClient } from '@/game/net/wsClient';
import { GameState, EntityState } from '@/game/types';
import './bestiary-arena.css';

const MAP_WIDTH = 15;
const MAP_HEIGHT = 11;
const TILE_SIZE = 32;

// Mapa EXATO do Rookgaard Sewers extraído do game.html do Bestiary Arena
const TILES = [
  // Row 0 (bottom=320px)
  { ground: { id: 353, cropX: 1, cropY: 0 }, objects: [{ id: 3994 }] },
  { ground: { id: 352, cropX: 2, cropY: 0 }, objects: [{ id: 4644 }] },
  { ground: { id: 351, cropX: 1, cropY: 0 }, objects: [{ id: 4635, cropX: 2 }] },
  { ground: { id: 351, cropX: 2, cropY: 0 }, objects: [{ id: 4635 }] },
  { ground: { id: 351, cropX: 3, cropY: 0 }, objects: [{ id: 4635, cropX: 1 }] },
  { ground: { id: 351, cropX: 0, cropY: 0 }, objects: [{ id: 4635, cropX: 2 }] },
  { ground: { id: 351, cropX: 1, cropY: 0 }, objects: [{ id: 4635 }] },
  { ground: { id: 352, cropX: 2, cropY: 1 }, objects: [{ id: 4643 }] },
  { ground: { id: 352, cropX: 1, cropY: 0 }, objects: [{ id: 2926 }] },
  { ground: { id: 382 }, objects: [] },
  { ground: { id: 373 }, objects: [{ id: 5557, cropX: 1 }] },
  { ground: { id: 373, cropX: 1 }, objects: [{ id: 5557, cropX: 2 }] },
  { ground: { id: 373, cropX: 2 }, objects: [{ id: 5557, cropX: 2 }] },
  { ground: { id: 373, cropX: 3 }, objects: [] },
  { ground: { id: 373 }, objects: [] },
  // Row 1 (bottom=288px)
  { ground: { id: 352, cropX: 3, cropY: 1 }, objects: [{ id: 4644 }] },
  { ground: { id: 351, cropX: 0, cropY: 1 }, objects: [{ id: 4640 }] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 353, cropX: 0, cropY: 1 }, objects: [{ id: 4636 }] },
  { ground: { id: 352, cropX: 3, cropY: 1 }, objects: [] },
  { ground: { id: 354, cropX: 2, cropY: 1 }, objects: [{ id: 3996 }] },
  { ground: { id: 355, cropX: 3, cropY: 1 }, objects: [{ id: 3995 }] },
  { ground: { id: 354, cropX: 2, cropY: 3 }, objects: [] },
  { ground: { id: 352, cropX: 3, cropY: 1 }, objects: [{ id: 2524 }] },
  { ground: { id: 352, cropX: 0, cropY: 1 }, objects: [{ id: 2473 }, { id: 2523, offsetX: 8, offsetY: 8 }] },
  { ground: { id: 352, cropX: 1, cropY: 1 }, objects: [{ id: 2471 }, { id: 2471, offsetX: 8, offsetY: 8 }] },
  // Row 2 (bottom=256px)
  { ground: { id: 351, cropX: 3, cropY: 2 }, objects: [{ id: 4634 }] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 351, cropX: 2, cropY: 2 }, objects: [{ id: 4639 }] },
  { ground: { id: 351, cropX: 3, cropY: 2 }, objects: [{ id: 4635 }] },
  { ground: { id: 354, cropX: 2, cropY: 2 }, objects: [{ id: 4643 }] },
  { ground: { id: 354, cropX: 2, cropY: 3 }, objects: [] },
  { ground: { id: 383 }, objects: [] },
  { ground: { id: 374 }, objects: [] },
  { ground: { id: 374 }, objects: [] },
  { ground: { id: 384 }, objects: [] },
  // Row 3 (bottom=224px)
  { ground: { id: 351, cropX: 3, cropY: 3 }, objects: [{ id: 4640 }] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 351, cropX: 1, cropY: 3 }, objects: [{ id: 4637 }] },
  { ground: { id: 351, cropX: 2, cropY: 3 }, objects: [{ id: 4633 }, { id: 1792 }] },
  { ground: { id: 351, cropX: 3, cropY: 3 }, objects: [{ id: 4633, cropX: 1 }, { id: 1793 }] },
  { ground: { id: 353, cropX: 2, cropY: 3 }, objects: [{ id: 4633 }, { id: 4633, cropX: 2 }] },
  { ground: { id: 351, cropX: 1, cropY: 3 }, objects: [{ id: 4638 }] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 351, cropX: 0, cropY: 3 }, objects: [{ id: 4636 }] },
  { ground: { id: 351, cropX: 1, cropY: 3 }, objects: [] },
  { ground: { id: 382 }, objects: [] },
  { ground: { id: 378 }, objects: [] },
  { ground: { id: 5721 }, objects: [] },
  { ground: { id: 380 }, objects: [] },
  // Row 4 (bottom=192px)
  { ground: { id: 351, cropX: 0, cropY: 0 }, objects: [{ id: 4634 }] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 351, cropX: 2, cropY: 0 }, objects: [{ id: 4640 }] },
  { ground: { id: 351, cropX: 3, cropY: 0 }, objects: [] },
  { ground: { id: 351, cropX: 0, cropY: 0 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 351, cropX: 1, cropY: 0 }, objects: [{ id: 4639 }] },
  { ground: { id: 351, cropX: 2, cropY: 0 }, objects: [{ id: 4635, cropX: 2 }] },
  { ground: { id: 351, cropX: 3, cropY: 0 }, objects: [{ id: 4636 }] },
  { ground: { id: 376 }, objects: [] },
  { ground: { id: 5715 }, objects: [] },
  { ground: { id: 362 }, objects: [] },
  // Row 5 (bottom=160px)
  { ground: { id: 353, cropX: 0, cropY: 1 }, objects: [{ id: 4640 }] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 353, cropX: 2, cropY: 1 }, objects: [{ id: 4637 }] },
  { ground: { id: 351, cropX: 3, cropY: 1 }, objects: [] },
  { ground: { id: 351, cropX: 0, cropY: 1 }, objects: [] },
  { ground: { id: 351, cropX: 1, cropY: 1 }, objects: [{ id: 4633, cropX: 1 }] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 351, cropX: 2, cropY: 1 }, objects: [{ id: 4635, cropX: 1 }] },
  { ground: { id: 351, cropX: 3, cropY: 1 }, objects: [] },
  { ground: { id: 376 }, objects: [] },
  { ground: { id: 362 }, objects: [] },
  { ground: { id: 362 }, objects: [] },
  // Row 6 (bottom=128px)
  { ground: { id: 351, cropX: 0, cropY: 2 }, objects: [{ id: 4638 }] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 351, cropX: 2, cropY: 2 }, objects: [] },
  { ground: { id: 351, cropX: 3, cropY: 2 }, objects: [] },
  { ground: { id: 351, cropX: 0, cropY: 2 }, objects: [] },
  { ground: { id: 351, cropX: 1, cropY: 2 }, objects: [] },
  { ground: { id: 351, cropX: 2, cropY: 2 }, objects: [{ id: 4640 }] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 351, cropX: 3, cropY: 2 }, objects: [{ id: 4635 }] },
  { ground: { id: 351, cropX: 0, cropY: 2 }, objects: [] },
  { ground: { id: 379 }, objects: [] },
  { ground: { id: 5726 }, objects: [] },
  { ground: { id: 5719 }, objects: [] },
  // Row 7 (bottom=96px)
  { ground: { id: 351, cropX: 1, cropY: 3 }, objects: [] },
  { ground: { id: 351, cropX: 2, cropY: 3 }, objects: [{ id: 4644 }] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 351, cropX: 3, cropY: 3 }, objects: [] },
  { ground: { id: 351, cropX: 0, cropY: 3 }, objects: [{ id: 4639 }] },
  { ground: { id: 351, cropX: 1, cropY: 3 }, objects: [] },
  { ground: { id: 362 }, objects: [] },
  { ground: { id: 5715 }, objects: [] },
  { ground: { id: 362 }, objects: [] },
  // Row 8 (bottom=64px)
  { ground: { id: 351, cropX: 2, cropY: 0 }, objects: [] },
  { ground: { id: 351, cropX: 3, cropY: 0 }, objects: [] },
  { ground: { id: 351, cropX: 0, cropY: 0 }, objects: [{ id: 4640 }] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 351, cropX: 1, cropY: 0 }, objects: [] },
  { ground: { id: 351, cropX: 2, cropY: 0 }, objects: [] },
  { ground: { id: 362 }, objects: [] },
  { ground: { id: 362 }, objects: [] },
  { ground: { id: 5717 }, objects: [] },
  { ground: { id: 362 }, objects: [] },
  // Row 9 (bottom=32px)
  { ground: { id: 353, cropX: 3, cropY: 1 }, objects: [] },
  { ground: { id: 352, cropX: 0, cropY: 1 }, objects: [{ id: 3994 }] },
  { ground: { id: 351, cropX: 1, cropY: 1 }, objects: [] },
  { ground: { id: 351, cropX: 2, cropY: 1 }, objects: [{ id: 4637 }] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 12706 }, objects: [] },
  { ground: { id: 353, cropX: 3, cropY: 1 }, objects: [{ id: 4636 }] },
  { ground: { id: 352, cropX: 0, cropY: 1 }, objects: [] },
  { ground: { id: 352, cropX: 1, cropY: 1 }, objects: [{ id: 3995 }] },
  { ground: { id: 382 }, objects: [] },
  { ground: { id: 373, cropX: 2 }, objects: [] },
  { ground: { id: 373, cropX: 3 }, objects: [] },
  { ground: { id: 373 }, objects: [] },
  // Row 10 (bottom=0px)
  { ground: { id: 353, cropX: 0, cropY: 2 }, objects: [] },
  { ground: { id: 352, cropX: 1, cropY: 2 }, objects: [] },
  { ground: { id: 354, cropX: 2, cropY: 2 }, objects: [{ id: 3996 }] },
  { ground: { id: 351, cropX: 3, cropY: 2 }, objects: [] },
  { ground: { id: 351, cropX: 0, cropY: 2 }, objects: [] },
  { ground: { id: 351, cropX: 1, cropY: 2 }, objects: [{ id: 4639 }] },
  { ground: { id: 351, cropX: 2, cropY: 2 }, objects: [] },
  { ground: { id: 353, cropX: 3, cropY: 2 }, objects: [] },
  { ground: { id: 352, cropX: 0, cropY: 2 }, objects: [] },
  { ground: { id: 354, cropX: 1, cropY: 2 }, objects: [] },
  { ground: { id: 351, cropX: 2, cropY: 2 }, objects: [{ id: 3607 }] },
  { ground: { id: 354, cropX: 3, cropY: 2 }, objects: [] },
  { ground: { id: 353, cropX: 0, cropY: 2 }, objects: [] },
  { ground: { id: 352, cropX: 1, cropY: 2 }, objects: [{ id: 3607 }] },
  { ground: { id: 352, cropX: 2, cropY: 2 }, objects: [] },
];

export default function Home() {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [connected, setConnected] = useState(false);
  const [currentMap, setCurrentMap] = useState(TILES);
  const [heroType, setHeroType] = useState<'knight' | 'paladin'>('knight');
  const gameClientRef = useRef<GameClient | null>(null);

  useEffect(() => {
    // Carregar mapa customizado do localStorage se existir
    const savedMap = localStorage.getItem('customMap');
    const savedHero = localStorage.getItem('selectedHero');
    
    if (savedMap) {
      try {
        setCurrentMap(JSON.parse(savedMap));
      } catch (e) {
        console.error('Erro ao carregar mapa customizado:', e);
      }
    }
    
    if (savedHero) {
      setHeroType(savedHero as 'knight' | 'paladin');
    }
  }, []);

  useEffect(() => {
    const client = new GameClient('ws://localhost:8080');
    gameClientRef.current = client;

    client.onStateUpdate = (state) => setGameState(state);
    client.onLog = (message) => setLogs((prev) => [...prev.slice(-49), message]);
    client.onConnectionChange = (isConnected) => setConnected(isConnected);

    client.connect();
    return () => client.disconnect();
  }, []);

  const handleStart = () => gameClientRef.current?.sendStart();
  const handlePause = () => gameClientRef.current?.sendPause();
  const handleReset = () => {
    gameClientRef.current?.sendReset();
    setLogs([]);
  };

  const monstersAlive = gameState?.entities.filter(e => e.team === 'B' && e.alive).length || 0;
  const monstersTotal = gameState?.entities.filter(e => e.team === 'B').length || 1;

  return (
    <div className="checkered w-full-even-down">
      <div className="flex min-h-screen flex-col">
        <div className="grow overflow-x-hidden px-2 sm:px-4 lg:px-2 2xl:mx-auto 2xl:w-[1194px]">
          
          {/* Header */}
          <header className="mb-2 flex min-h-[36px] items-center justify-between pt-2 lg:gap-4 lg:pt-3 2xl:mb-3">
            <nav className="w-full">
              <ul className="pixel-font-16 flex items-center gap-2 text-whiteRegular [&_*]:focus-style-visible">
                <li>
                  <a className="group" href="/">
                    <img height="22" width="22" alt="Auto Battler" className="pixelated opacity-70 grayscale-75 group-hover:opacity-100" src="/assets/logo.png"/>
                  </a>
                </li>
                <li className="hover:text-whiteExp">
                  <span className="font-bold">⚔️ Auto Battler</span>
                </li>
                <li className="ml-auto translate-y-px lg:ml-0">
                  <span className={connected ? 'text-green-400' : 'text-red-400'}>
                    {connected ? '● Online' : '○ Offline'}
                  </span>
                </li>
              </ul>
            </nav>
          </header>

          {/* Main */}
          <main>
            <div>
              <div className="flex flex-col justify-center gap-2 2xl:flex-row">
                
                {/* Game Frame */}
                <div className="frame-4 surface-regular relative -mx-2 w-screen overflow-hidden min-[424px]:mx-0 min-[424px]:w-full sm:p-2">
                  <div className="ml-[-64px] min-[424px]:ml-[min(-64px+100%-398px,0px)]">
                    <div className="frame-pressed-1 mx-auto w-fit min-[506px]:relative">
                      
                      {/* HUD Superior Direito */}
                      <div className="pointer-events-none absolute right-0 top-0 z-1 flex h-full flex-col items-end justify-between text-right leading-none animate-in fade-in">
                        <div data-downscaled-text="true" data-dragging="false" className="pointer-events-none pr-1 pt-1 transition-opacity data-[dragging='true']:opacity-30" style={{ background: 'radial-gradient(ellipse at top right, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 60%, transparent 70%, transparent 100%)' }}>
                          <span className="relative font-outlined-fill text-transparent" style={{ lineHeight: 1, fontSize: '32px' }} translate="no">
                            {monstersAlive}/{monstersTotal}
                          </span>
                          <div>
                            <span className="relative font-outlined-fill text-transparent" style={{ lineHeight: 1, fontSize: '16px' }} translate="no">
                              Monstros
                            </span>
                          </div>
                        </div>
                        <div className="grid justify-items-end">
                          <div data-downscaled-text="true" data-dragging="false" className="flex items-center gap-1 pl-2 pr-1 pb-1 transition-opacity data-[downscaled-text='false']:gap-2 data-[downscaled-text='false']:pt-4 data-[dragging='true']:opacity-0" style={{ background: 'radial-gradient(ellipse at bottom right, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 60%, transparent 70%, transparent 100%)' }}>
                            <div className="pointer-events-none text-right">
                              <div>
                                <span className="relative font-outlined-fill text-transparent" style={{ lineHeight: 1, fontSize: '16px' }} translate="no">
                                  Rookgaard
                                </span>
                              </div>
                              <span className="relative font-outlined-fill text-transparent" style={{ lineHeight: 1, fontSize: '32px' }} translate="no">
                                Sewers
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* HUD Superior Esquerdo - Loot Button */}
                      <div data-visible="true" className="absolute left-0 top-0 z-1 pb-5 pl-1.5 pr-8 pt-1.5 animate-in fade-in data-[visible='false']:opacity-0" style={{ filter: 'drop-shadow(0 0 18px #00000030)', background: 'radial-gradient(ellipse at top left, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 40%, transparent 70%)' }}>
                        <div data-removed="0" className="mb-0 max-h-[21px] data-[removed='false']:mb-2 data-[removed='true']:max-h-0 data-[removed='true']:opacity-0" style={{ transition: 'margin-bottom 0.2s ease-out, max-height 0.2s ease-out, opacity 0.2s ease-out' }}>
                          <div className="flex min-h-[21px] gap-2">
                            <button className="focus-style-visible flex items-center justify-center tracking-wide text-whiteRegular disabled:cursor-not-allowed disabled:text-whiteDark/60 disabled:grayscale-50 frame-1-blue active:frame-pressed-1-blue surface-blue gap-1 px-2 py-0.5 pb-[3px] pixel-font-14 [&_svg]:size-[11px] [&_svg]:mb-[1px] [&_svg]:mt-[2px]">
                              <img src="/assets/icons/pot.png" className="pixelated mr-0.5 translate-x-px" width="10" height="11" alt="loot"/>
                              Loot
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Viewport */}
                      <div id="viewport" className="responsive-zoom-factor overflow-hidden lg:w-[960px]">
                        <div className="relative z-0 select-none" style={{ width: 'calc(480px * var(--zoomFactor))', height: 'calc(352px * var(--zoomFactor))' }}>
                          
                          {/* Background Scene - Tiles */}
                          <div id="background-scene">
                            <div id="tiles">
                              {currentMap.map((tile, index) => {
                                const x = index % MAP_WIDTH;
                                const y = Math.floor(index / MAP_WIDTH);
                                const rightPx = (MAP_WIDTH - 1 - x) * TILE_SIZE;
                                const bottomPx = (MAP_HEIGHT - 1 - y) * TILE_SIZE;
                                const zIndex = x * 2;

                                return (
                                  <div
                                    key={`tile-${index}`}
                                    id={`tile-index-${index}`}
                                    style={{
                                      zIndex,
                                      right: `calc(${rightPx}px * var(--zoomFactor))`,
                                      bottom: `calc(${bottomPx}px * var(--zoomFactor))`,
                                    }}
                                    className="pointer-events-none absolute size-scaled-sprite [&>*]:absolute [&>*]:bottom-0 [&>*]:right-0"
                                  >
                                    {/* Ground */}
                                    <div className={`sprite item relative id-${tile.ground.id}`} style={{ zIndex: 0 }}>
                                      <div className="viewport">
                                        <img
                                          alt={String(tile.ground.id)}
                                          data-cropped={tile.ground.cropX !== undefined ? "true" : "false"}
                                          className="spritesheet"
                                          style={{
                                            '--cropX': tile.ground.cropX ?? 0,
                                            '--cropY': tile.ground.cropY ?? 0,
                                          } as React.CSSProperties}
                                        />
                                      </div>
                                    </div>

                                    {/* Objects */}
                                    {tile.objects.map((obj, objIdx) => (
                                      <div
                                        key={`obj-${index}-${objIdx}`}
                                        className={`sprite item relative id-${obj.id}`}
                                        style={{
                                          zIndex: 1000,
                                          ...(obj.offsetX ? { right: `calc(${obj.offsetX}px * var(--zoomFactor))` } : {}),
                                          ...(obj.offsetY ? { bottom: `calc(${obj.offsetY}px * var(--zoomFactor))` } : {}),
                                        }}
                                      >
                                        <div className="viewport">
                                          <img
                                            alt={String(obj.id)}
                                            data-cropped={obj.cropX !== undefined ? "true" : "false"}
                                            className="spritesheet"
                                            style={{
                                              '--cropX': obj.cropX ?? 0,
                                              '--cropY': obj.cropY ?? 0,
                                            } as React.CSSProperties}
                                          />
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          {/* Entities */}
                          {gameState?.entities.filter(e => e.alive).map(entity => (
                            <Entity key={entity.id} entity={entity} isMoving={gameState.status === 'running'} />
                          ))}

                        </div>
                      </div>

                      {/* Connection Overlay */}
                      {!connected && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-50">
                          <div className="text-amber-400 text-xl animate-pulse font-outlined-fill">
                            Conectando ao servidor...
                          </div>
                        </div>
                      )}

                    </div>
                  </div>
                </div>

                {/* Side Panel */}
                <div className="grid grid-cols-2 gap-2 gap-y-1.5 sm:grid-cols-[1fr_min-content] sm:grid-rows-[3fr] sm:gap-y-2 2xl:grid-cols-[min-content]">
                  
                  {/* Player Slot */}
                  <button className="focus-style relative group row-span-2 sm:order-2 sm:row-span-1 2xl:order-first" type="button">
                    <div className="pixel-font-16 grid grid-cols-[min-content_1fr] items-center gap-2 frame-1 surface-regular h-full px-1 py-0.5 text-left group-active:frame-pressed-1">
                      <div className="container-slot surface-darker relative p-0.5">
                        <div className="relative z-1 h-sprite w-sprite">
                          <div className={`sprite outfit id-${heroType === 'knight' ? '21' : '64'} idle west pointer-events-none`}>
                            <div className="viewport">
                              <img alt="Player" className="actor spritesheet" />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="truncate pb-px pr-0.5">
                        <p className="text-whiteBrightest">{heroType === 'knight' ? 'Knight' : 'Paladin'}</p>
                        <div className="flex justify-between gap-2">
                          <span className="pixel-font-14 text-whiteRegular">Level</span>
                          <span>15</span>
                        </div>
                        <div className="frame-pressed-1">
                          <div className="relative h-1 w-full bg-black">
                            <div className="absolute left-0 top-0 flex h-full w-full">
                              <div className="h-full shrink-0 bg-expBar" style={{ width: '45%' }}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>

                  {/* Start Button */}
                  <div className="sm:order-3">
                    <div className="flex">
                      <button 
                        onClick={handleStart}
                        disabled={!connected || gameState?.status === 'running'}
                        data-full="false"
                        className="focus-style-visible flex items-center justify-center tracking-wide text-whiteRegular disabled:cursor-not-allowed disabled:text-whiteDark/60 disabled:grayscale-50 frame-1-green active:frame-pressed-1-green surface-green gap-1 px-2 py-0.5 pb-[3px] pixel-font-14 [&_svg]:size-[11px] [&_svg]:mb-[1px] [&_svg]:mt-[2px] w-full whitespace-nowrap sm:pixel-font-32 data-[full='false']:pl-[10px] sm:gap-2 sm:px-4 sm:py-1 sm:pb-1.5 data-[full='false']:sm:pl-[20px]"
                      >
                        Iniciar
                      </button>
                    </div>
                  </div>

                  {/* Map/Editor Buttons */}
                  <div className="flex flex-col gap-1">
                    <button 
                      onClick={() => window.location.href = '/editor'}
                      className="focus-style-visible flex items-center justify-center tracking-wide text-whiteRegular frame-1-blue active:frame-pressed-1-blue surface-blue gap-1 px-2 py-0.5 pb-[3px] pixel-font-14 whitespace-nowrap"
                    >
                      🎨 Editor
                    </button>
                    <button 
                      onClick={gameState?.status === 'running' ? handlePause : handleReset}
                      disabled={!connected}
                      className="focus-style-visible flex items-center justify-center tracking-wide text-whiteRegular disabled:cursor-not-allowed disabled:text-whiteDark/60 disabled:grayscale-50 frame-1 active:frame-pressed-1 surface-regular gap-1 px-2 py-0.5 pb-[3px] pixel-font-14 whitespace-nowrap"
                    >
                      {gameState?.status === 'running' ? '⏸️ Pausar' : '🔄 Reset'}
                    </button>
                  </div>

                  {/* Bestiary Panel */}
                  <div className="flex flex-col gap-1 col-span-full mt-0.5 sm:col-span-1 sm:row-span-3 sm:mt-0">
                    <div dir="ltr" data-orientation="horizontal">
                      <div role="tablist" aria-orientation="horizontal" className="flex 2xl:max-w-[182px] 2xl:overflow-hidden" tabIndex={-1} data-orientation="horizontal" style={{ outline: 'none' }}>
                        <button 
                          type="button" 
                          role="tab" 
                          aria-selected="true"
                          data-state="active"
                          id="tab-monster"
                          className="focus-style-visible console-frame-inactive pixel-font-16 surface-dark relative whitespace-nowrap text-center text-whiteRegular disabled:dithered data-[state=active]:console-frame-active data-[state=active]:surface-regular disabled:pointer-events-none disabled:text-whiteBrightest data-[state=active]:z-2 data-[state=active]:text-whiteBrightest px-2.5 data-[full='true']:2xl:console-frame-active-full data-[full='true']:2xl:surface-dark data-[state='inactive']:truncate 2xl:px-1.5 data-[full='true']:2xl:w-full data-[full='true']:2xl:text-left data-[full='true']:2xl:text-whiteDark"
                          data-full="true"
                          tabIndex={-1}
                          data-orientation="horizontal"
                        >
                          Combat Log
                        </button>
                      </div>
                      <div 
                        data-state="active" 
                        data-orientation="horizontal" 
                        role="tabpanel" 
                        tabIndex={0}
                        className="focus-style-visible frame-2 surface-regular relative z-1 -mt-0.5 p-0.5 text-whiteRegular focus-visible:z-3"
                        style={{ animationDuration: '0s' }}
                      >
                        <div className="frame-3">
                          <div dir="ltr" className="relative overflow-hidden h-[max(42px,calc(100dvh-550px))] sm:h-[118px] 2xl:h-[540px]" style={{ position: 'relative' }}>
                            <div className="h-full w-full overflow-y-auto px-1 py-1">
                              <div className="pixel-font-14 space-y-0.5">
                                {logs.length === 0 ? (
                                  <p className="text-whiteDark">Aguardando combate...</p>
                                ) : (
                                  logs.map((log, i) => (
                                    <p key={i} className="text-whiteRegular" dangerouslySetInnerHTML={{ __html: formatLog(log) }} />
                                  ))
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </main>

        </div>
      </div>
    </div>
  );
}

// ============================================================================
// ENTITY COMPONENT
// ============================================================================

function Entity({ entity, isMoving }: { entity: EntityState; isMoving: boolean }) {
  const outfitId = entity.creatureId === 'knight' ? 500001 : 
                   entity.creatureId === 'paladin' ? 64 : 21;
  
  const direction = 'west';
  const state = isMoving ? 'moving' : 'idle';
  
  const rightPx = (MAP_WIDTH - 1 - entity.pos.x) * TILE_SIZE;
  const bottomPx = (MAP_HEIGHT - 1 - entity.pos.y) * TILE_SIZE;
  
  const hpPercent = (entity.hp / entity.hpMax) * 100;
  const name = entity.creatureId.charAt(0).toUpperCase() + entity.creatureId.slice(1);

  return (
    <>
      {/* Entity HUD */}
      <div
        className="pointer-events-none absolute flex flex-col items-center"
        style={{
          bottom: `calc(${bottomPx + 56}px * var(--zoomFactor))`,
          right: `calc(${rightPx - 32}px * var(--zoomFactor))`,
          zIndex: 20000 + entity.pos.y,
          width: `calc(96px * var(--zoomFactor))`,
          transition: 'right 0.4s linear, bottom 0.4s linear',
        }}
      >
        <span className="font-outlined-fill whitespace-nowrap" style={{ fontSize: '14px', lineHeight: 1 }}>
          {name}
        </span>
        <div className="h-1 w-7 border border-black bg-black mt-0.5">
          <div 
            className="h-full transition-all duration-200"
            style={{ 
              width: `${hpPercent}%`, 
              background: hpPercent > 50 ? '#60c060' : hpPercent > 25 ? '#c0c060' : '#ff6666' 
            }}
          />
        </div>
      </div>

      {/* Entity Sprite */}
      <button
        disabled
        className="focus-style-visible absolute touch-none"
        style={{
          width: `calc(32px * var(--zoomFactor))`,
          height: `calc(32px * var(--zoomFactor))`,
          bottom: `calc(${bottomPx}px * var(--zoomFactor))`,
          right: `calc(${rightPx}px * var(--zoomFactor))`,
          zIndex: 1000 + entity.pos.y,
          transition: 'right 0.4s linear, bottom 0.4s linear',
        }}
      >
        <div className={`sprite outfit id-${outfitId} ${state} ${direction} pointer-events-none absolute bottom-0 right-0 select-none`}>
          <div className="viewport">
            <img
              alt={name}
              className="actor spritesheet"
              data-shiny="false"
              style={{ animationPlayState: isMoving ? 'running' : 'paused' }}
            />
          </div>
        </div>
      </button>
    </>
  );
}

function formatLog(log: string): string {
  return log
    .replace(/(\d+)/g, '<span style="color: #ffcc00">$1</span>')
    .replace(/(ataca|attacks|hit|atacou)/gi, '<span style="color: #ff6666">$1</span>')
    .replace(/(cura|heals)/gi, '<span style="color: #66ff66">$1</span>')
    .replace(/(morreu|died|kills)/gi, '<span style="color: #ff3333; font-weight: bold">$1</span>');
}
