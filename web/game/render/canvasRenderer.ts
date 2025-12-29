import { GameState, EntityState, CONSTANTS } from '../types';
import { ARENA_MAP, TILE_TYPES, ARENA_BLOCKED } from '../data/maps';
import { CREATURES, getCreature } from '../data/creatures';

// ============================================================================
// CANVAS RENDERER - ESTILO TIBIA/BESTIARY ARENA
// ============================================================================

export class GameRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private gameState: GameState | null = null;
  private animationId: number | null = null;
  private running: boolean = false;
  private animationFrame: number = 0;
  private lastFrameTime: number = 0;
  private backgroundImage: HTMLImageElement | null = null;
  
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Failed to get 2D context');
    }
    this.ctx = ctx;
    
    // Desabilitar anti-aliasing para pixel art
    ctx.imageSmoothingEnabled = false;
    
    // Tentar carregar imagem de fundo
    this.loadBackground();
  }
  
  private loadBackground(): void {
    const img = new Image();
    img.onload = () => {
      this.backgroundImage = img;
    };
    img.onerror = () => {
      // Tentar SVG se PNG falhar
      const svg = new Image();
      svg.onload = () => {
        this.backgroundImage = svg;
      };
      svg.onerror = () => {
        console.log('Background image not found, using decorative pattern');
      };
      svg.src = '/assets/background.svg';
    };
    // Você pode colocar uma imagem em: web/public/assets/background.png ou .svg
    img.src = '/assets/background.png';
  }
  
  start(): void {
    if (this.running) return;
    this.running = true;
    this.lastFrameTime = performance.now();
    this.render();
  }
  
  stop(): void {
    this.running = false;
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }
  
  updateState(state: GameState): void {
    this.gameState = state;
  }
  
  private render = (): void => {
    if (!this.running) return;
    
    const now = performance.now();
    if (now - this.lastFrameTime > 100) {
      this.animationFrame++;
      this.lastFrameTime = now;
    }
    
    this.clear();
    this.renderMap();
    
    if (this.gameState) {
      this.renderEntities();
      this.renderUI();
    }
    
    this.animationId = requestAnimationFrame(this.render);
  };
  
  private clear(): void {
    // Fundo escuro base
    this.ctx.fillStyle = '#0a0a0a';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Se tem imagem de fundo, desenhar
    if (this.backgroundImage) {
      this.ctx.globalAlpha = 0.3; // Semi-transparente
      this.ctx.drawImage(
        this.backgroundImage, 
        0, 0, 
        this.canvas.width, 
        this.canvas.height
      );
      this.ctx.globalAlpha = 1.0;
    } else {
      // Padrão decorativo se não tiver imagem
      this.drawDecorativeBackground();
    }
  }
  
  private drawDecorativeBackground(): void {
    const ctx = this.ctx;
    
    // Gradiente radial do centro
    const gradient = ctx.createRadialGradient(
      this.canvas.width / 2, this.canvas.height / 2, 0,
      this.canvas.width / 2, this.canvas.height / 2, this.canvas.width / 2
    );
    gradient.addColorStop(0, '#1a1410');
    gradient.addColorStop(1, '#0a0a0a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Padrão de pontos decorativos (estilo Tibia)
    ctx.fillStyle = 'rgba(139, 115, 85, 0.1)';
    for (let x = 0; x < this.canvas.width; x += 32) {
      for (let y = 0; y < this.canvas.height; y += 32) {
        if ((x + y) % 64 === 0) {
          ctx.fillRect(x, y, 2, 2);
        }
      }
    }
  }
  
  private renderMap(): void {
    const map = ARENA_MAP;
    
    // Calcular tile size dinâmico baseado no canvas
    const tileWidth = Math.floor(this.canvas.width / map.width);
    const tileHeight = Math.floor(this.canvas.height / map.height);
    const tileSize = Math.min(tileWidth, tileHeight);
    
    // Calcular offset para centralizar o mapa
    const offsetX = Math.floor((this.canvas.width - map.width * tileSize) / 2);
    const offsetY = Math.floor((this.canvas.height - map.height * tileSize) / 2);
    
    // Desenhar borda decorativa ao redor do mapa (estilo Bestiary Arena)
    this.drawMapBorder(offsetX, offsetY, map.width * tileSize, map.height * tileSize);
    
    // Desenhar camada de chão
    for (let y = 0; y < map.height; y++) {
      for (let x = 0; x < map.width; x++) {
        const tileId = map.ground[y][x];
        const tile = TILE_TYPES[tileId];
        const px = offsetX + x * tileSize;
        const py = offsetY + y * tileSize;
        
        if (tile) {
          // Cor base do tile
          this.ctx.fillStyle = tile.color;
          this.ctx.fillRect(px, py, tileSize, tileSize);
          
          // Adicionar textura/variação
          this.addTileTexture(px, py, tileSize, tileId);
          
          // Borda sutil
          if (tile.borderColor) {
            this.ctx.strokeStyle = tile.borderColor;
            this.ctx.lineWidth = 1;
            this.ctx.strokeRect(px + 0.5, py + 0.5, tileSize - 1, tileSize - 1);
          }
        }
      }
    }
    
    // Desenhar camada de objetos
    for (let y = 0; y < map.height; y++) {
      for (let x = 0; x < map.width; x++) {
        const objectId = map.objects[y][x];
        if (objectId > 0) {
          const px = offsetX + x * tileSize;
          const py = offsetY + y * tileSize;
          this.renderObject(px, py, tileSize, objectId);
        }
      }
    }
    
    // Desenhar grid sutil (opcional)
    this.ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
    this.ctx.lineWidth = 1;
    for (let y = 0; y <= map.height; y++) {
      this.ctx.beginPath();
      this.ctx.moveTo(offsetX, offsetY + y * tileSize);
      this.ctx.lineTo(offsetX + map.width * tileSize, offsetY + y * tileSize);
      this.ctx.stroke();
    }
    for (let x = 0; x <= map.width; x++) {
      this.ctx.beginPath();
      this.ctx.moveTo(offsetX + x * tileSize, offsetY);
      this.ctx.lineTo(offsetX + x * tileSize, offsetY + map.height * tileSize);
      this.ctx.stroke();
    }
  }
  
  private addTileTexture(px: number, py: number, size: number, tileId: number): void {
    // Textura simples - pronto para adicionar sprites
    const ctx = this.ctx;
    
    if (tileId === 0) {
      // Arena floor - grid sutil apenas
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.lineWidth = 1;
      ctx.strokeRect(px + 0.5, py + 0.5, size - 1, size - 1);
    } else if (tileId === 1) {
      // Parede - sombreamento simples
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.fillRect(px, py, size, 4); // Topo mais escuro
    }
  }
  
  private renderObject(px: number, py: number, size: number, objectId: number): void {
    const ctx = this.ctx;
    
    switch (objectId) {
      case 5: // Árvore
        // Tronco
        ctx.fillStyle = '#5c4033';
        ctx.fillRect(px + size / 2 - 4, py + size / 2, 8, size / 2);
        // Copa
        ctx.fillStyle = '#228b22';
        ctx.beginPath();
        ctx.arc(px + size / 2, py + size / 3, size / 3, 0, Math.PI * 2);
        ctx.fill();
        // Sombra
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.ellipse(px + size / 2, py + size - 4, size / 3, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        break;
        
      case 6: // Rocha/Pilar
        // Sombra
        ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        ctx.beginPath();
        ctx.ellipse(px + size / 2 + 2, py + size - 3, size / 3, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        // Rocha principal
        ctx.fillStyle = '#666666';
        ctx.beginPath();
        ctx.moveTo(px + size / 2, py + 4);
        ctx.lineTo(px + size - 6, py + size / 2);
        ctx.lineTo(px + size - 4, py + size - 6);
        ctx.lineTo(px + 4, py + size - 6);
        ctx.lineTo(px + 6, py + size / 2);
        ctx.closePath();
        ctx.fill();
        // Highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.beginPath();
        ctx.moveTo(px + size / 2, py + 4);
        ctx.lineTo(px + size - 6, py + size / 2);
        ctx.lineTo(px + size / 2, py + size / 2);
        ctx.closePath();
        ctx.fill();
        break;
    }
  }
  
  private renderEntities(): void {
    if (!this.gameState) return;
    
    const map = ARENA_MAP;
    
    // Calcular tile size dinâmico
    const tileWidth = Math.floor(this.canvas.width / map.width);
    const tileHeight = Math.floor(this.canvas.height / map.height);
    const tileSize = Math.min(tileWidth, tileHeight);
    
    const offsetX = Math.floor((this.canvas.width - map.width * tileSize) / 2);
    const offsetY = Math.floor((this.canvas.height - map.height * tileSize) / 2);
    
    // Ordenar entidades por Y para efeito de profundidade
    const sortedEntities = [...this.gameState.entities].sort((a, b) => a.pos.y - b.pos.y);
    
    for (const entity of sortedEntities) {
      if (!entity.alive) continue;
      
      const px = offsetX + entity.pos.x * tileSize;
      const py = offsetY + entity.pos.y * tileSize;
      
      this.renderCreature(entity, px, py, tileSize);
    }
  }
  
  private renderCreature(entity: EntityState, px: number, py: number, size: number): void {
    const ctx = this.ctx;
    const creature = getCreature(entity.creatureId);
    
    // Cores padrão se a criatura não estiver definida
    const color = creature?.color || (entity.team === 'A' ? '#4a9eff' : '#ff4a4a');
    const borderColor = creature?.borderColor || '#ffffff';
    const creatureSize = (creature?.size || 0.8) * size * 0.8;
    
    const centerX = px + size / 2;
    const centerY = py + size / 2;
    
    // Sombra no chão
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.beginPath();
    ctx.ellipse(centerX, py + size - 4, creatureSize / 2, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Corpo da criatura (formato mais interessante)
    ctx.fillStyle = color;
    
    // Desenhar forma baseada no tipo de criatura
    if (entity.creatureId.includes('orc') || entity.creatureId === 'cyclops' || entity.creatureId === 'demon') {
      // Monstros - formato mais quadrado/ameaçador
      this.drawMonsterShape(centerX, centerY - 2, creatureSize / 2);
    } else if (entity.creatureId === 'skeleton') {
      // Skeleton - fino
      this.drawSkeletonShape(centerX, centerY - 2, creatureSize / 2);
    } else if (entity.creatureId === 'dragon') {
      // Dragão - forma maior
      this.drawDragonShape(centerX, centerY - 2, creatureSize / 2);
    } else {
      // Heróis - formato mais humanóide
      this.drawHeroShape(centerX, centerY - 2, creatureSize / 2);
    }
    
    ctx.fill();
    
    // Borda
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Indicador de time (pequeno emblema)
    const teamColor = entity.team === 'A' ? '#4a9eff' : '#ff4a4a';
    ctx.fillStyle = teamColor;
    ctx.beginPath();
    ctx.arc(centerX + creatureSize / 2 - 4, centerY - creatureSize / 2 + 4, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 1;
    ctx.stroke();
    
    // Nome da criatura
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.font = 'bold 10px Arial';
    ctx.textAlign = 'center';
    const name = creature?.name || entity.creatureId;
    ctx.strokeText(name, centerX, py - 8);
    ctx.fillText(name, centerX, py - 8);
    
    // Barra de HP
    this.renderHealthBar(entity, px + 2, py - 3, size - 4, creature?.hpMax || 100);
  }
  
  private drawHeroShape(cx: number, cy: number, radius: number): void {
    const ctx = this.ctx;
    // Formato humanóide estilizado
    ctx.beginPath();
    ctx.arc(cx, cy - radius * 0.3, radius * 0.6, 0, Math.PI * 2); // Cabeça
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cx, cy + radius * 0.3, radius * 0.7, radius * 0.9, 0, 0, Math.PI * 2); // Corpo
  }
  
  private drawMonsterShape(cx: number, cy: number, radius: number): void {
    const ctx = this.ctx;
    // Formato mais bruto/quadrado
    ctx.beginPath();
    ctx.moveTo(cx - radius, cy - radius * 0.5);
    ctx.lineTo(cx - radius * 0.7, cy - radius);
    ctx.lineTo(cx + radius * 0.7, cy - radius);
    ctx.lineTo(cx + radius, cy - radius * 0.5);
    ctx.lineTo(cx + radius * 0.9, cy + radius);
    ctx.lineTo(cx - radius * 0.9, cy + radius);
    ctx.closePath();
  }
  
  private drawSkeletonShape(cx: number, cy: number, radius: number): void {
    const ctx = this.ctx;
    // Formato fino
    ctx.beginPath();
    ctx.arc(cx, cy - radius * 0.5, radius * 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cx, cy + radius * 0.3, radius * 0.4, radius * 0.8, 0, 0, Math.PI * 2);
  }
  
  private drawDragonShape(cx: number, cy: number, radius: number): void {
    const ctx = this.ctx;
    // Formato de dragão
    ctx.beginPath();
    ctx.moveTo(cx - radius, cy);
    ctx.lineTo(cx - radius * 1.2, cy - radius * 0.5); // Asa esquerda
    ctx.lineTo(cx - radius * 0.5, cy - radius * 0.3);
    ctx.lineTo(cx, cy - radius); // Cabeça
    ctx.lineTo(cx + radius * 0.5, cy - radius * 0.3);
    ctx.lineTo(cx + radius * 1.2, cy - radius * 0.5); // Asa direita
    ctx.lineTo(cx + radius, cy);
    ctx.lineTo(cx + radius * 0.5, cy + radius);
    ctx.lineTo(cx - radius * 0.5, cy + radius);
    ctx.closePath();
  }
  
  private renderHealthBar(entity: EntityState, x: number, y: number, width: number, hpMax: number): void {
    const ctx = this.ctx;
    const height = 5;
    const hpPercent = Math.max(0, entity.hp / hpMax);
    
    // Background
    ctx.fillStyle = '#222';
    ctx.fillRect(x, y, width, height);
    
    // HP atual com cor baseada na porcentagem
    let hpColor = '#00ff00'; // Verde
    if (hpPercent < 0.25) {
      hpColor = '#ff0000'; // Vermelho
    } else if (hpPercent < 0.5) {
      hpColor = '#ffaa00'; // Laranja
    } else if (hpPercent < 0.75) {
      hpColor = '#ffff00'; // Amarelo
    }
    
    ctx.fillStyle = hpColor;
    ctx.fillRect(x + 1, y + 1, (width - 2) * hpPercent, height - 2);
    
    // Borda
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, width, height);
    
    // Texto de HP (se tiver espaço)
    if (width > 40) {
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 8px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`${entity.hp}/${hpMax}`, x + width / 2, y + height + 9);
    }
  }
  
  private renderUI(): void {
    if (!this.gameState) return;
    
    const ctx = this.ctx;
    
    // Caixa de info no canto
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(5, 5, 150, 55);
    ctx.strokeStyle = '#444';
    ctx.lineWidth = 1;
    ctx.strokeRect(5, 5, 150, 55);
    
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`Tick: ${this.gameState.tick}`, 12, 22);
    
    const statusText: Record<string, string> = {
      idle: '⏹️ Aguardando',
      running: '▶️ Em Combate',
      paused: '⏸️ Pausado',
      finished: '🏁 Finalizado',
    };
    
    ctx.fillText(statusText[this.gameState.status] || this.gameState.status, 12, 38);
    
    // Contador de entidades vivas
    const teamA = this.gameState.entities.filter(e => e.team === 'A' && e.alive).length;
    const teamB = this.gameState.entities.filter(e => e.team === 'B' && e.alive).length;
    ctx.fillStyle = '#4a9eff';
    ctx.fillText(`Heróis: ${teamA}`, 12, 54);
    ctx.fillStyle = '#ff4a4a';
    ctx.fillText(`Monstros: ${teamB}`, 80, 54);
    
    // Se a partida terminou, mostrar vencedor
    if (this.gameState.status === 'finished' && this.gameState.winner) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
      ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      
      const winColor = this.gameState.winner === 'A' ? '#4a9eff' : '#ff4a4a';
      const winText = this.gameState.winner === 'A' ? 'HERÓIS VENCERAM!' : 'MONSTROS VENCERAM!';
      
      // Sombra do texto
      ctx.fillStyle = '#000';
      ctx.font = 'bold 42px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(winText, this.canvas.width / 2 + 3, this.canvas.height / 2 + 3);
      
      // Texto principal
      ctx.fillStyle = winColor;
      ctx.fillText(winText, this.canvas.width / 2, this.canvas.height / 2);
      
      ctx.fillStyle = '#ffffff';
      ctx.font = '20px Arial';
      ctx.fillText(
        this.gameState.reason || '',
        this.canvas.width / 2,
        this.canvas.height / 2 + 40
      );
      
      ctx.font = '16px Arial';
      ctx.fillStyle = '#aaa';
      ctx.fillText(
        'Pressione RESET para jogar novamente',
        this.canvas.width / 2,
        this.canvas.height / 2 + 80
      );
    }
  }
  
  private drawMapBorder(x: number, y: number, width: number, height: number): void {
    const ctx = this.ctx;
    const borderWidth = 4;
    
    // Borda externa escura (estilo Tibia)
    ctx.strokeStyle = '#1a1410';
    ctx.lineWidth = borderWidth + 2;
    ctx.strokeRect(x - borderWidth - 1, y - borderWidth - 1, width + (borderWidth + 1) * 2, height + (borderWidth + 1) * 2);
    
    // Borda principal dourada (estilo Bestiary Arena)
    ctx.strokeStyle = '#8b7355';
    ctx.lineWidth = borderWidth;
    ctx.strokeRect(x - borderWidth, y - borderWidth, width + borderWidth * 2, height + borderWidth * 2);
    
    // Borda interna clara para efeito 3D
    ctx.strokeStyle = '#a08970';
    ctx.lineWidth = 1;
    ctx.strokeRect(x - 1, y - 1, width + 2, height + 2);
    
    // Cantos decorativos (pequenos quadrados nos 4 cantos)
    const cornerSize = 8;
    ctx.fillStyle = '#8b7355';
    
    // Canto superior esquerdo
    ctx.fillRect(x - borderWidth - cornerSize, y - borderWidth - cornerSize, cornerSize, cornerSize);
    // Canto superior direito
    ctx.fillRect(x + width + borderWidth, y - borderWidth - cornerSize, cornerSize, cornerSize);
    // Canto inferior esquerdo
    ctx.fillRect(x - borderWidth - cornerSize, y + height + borderWidth, cornerSize, cornerSize);
    // Canto inferior direito
    ctx.fillRect(x + width + borderWidth, y + height + borderWidth, cornerSize, cornerSize);
  }
}
