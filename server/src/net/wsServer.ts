import { WebSocketServer, WebSocket } from 'ws';
import { GameEngine } from '../engine/gameEngine';
import { GameLoop } from '../engine/loop';
import { ClientMessage, ServerMessage } from '../../../shared/src/messages';

// ============================================================================
// WEBSOCKET SERVER
// ============================================================================

const PORT = 8080;
const SNAPSHOT_INTERVAL_MS = 100; // 10 snapshots por segundo

export class WSServer {
  private wss: WebSocketServer;
  private engine: GameEngine;
  private loop: GameLoop;
  private clients: Set<WebSocket>;
  private snapshotIntervalId: NodeJS.Timeout | null;
  
  constructor() {
    this.wss = new WebSocketServer({ port: PORT });
    this.engine = new GameEngine('arena');
    this.loop = new GameLoop(this.engine, 20);
    this.clients = new Set();
    this.snapshotIntervalId = null;
    
    this.setupServer();
  }
  
  private setupServer(): void {
    this.wss.on('connection', (ws: WebSocket) => {
      console.log('Client connected');
      this.clients.add(ws);
      
      // Enviar estado inicial
      this.sendSnapshot(ws);
      
      ws.on('message', (data: Buffer) => {
        this.handleMessage(ws, data);
      });
      
      ws.on('close', () => {
        console.log('Client disconnected');
        this.clients.delete(ws);
      });
      
      ws.on('error', (error) => {
        console.error('WebSocket error:', error);
      });
    });
    
    // Iniciar envio de snapshots
    this.startSnapshotBroadcast();
    
    console.log(`WebSocket server running on ws://localhost:${PORT}`);
  }
  
  private handleMessage(ws: WebSocket, data: Buffer): void {
    try {
      const message: ClientMessage = JSON.parse(data.toString());
      
      switch (message.type) {
        case 'START_MATCH':
          this.handleStart();
          break;
          
        case 'PAUSE_MATCH':
          this.handlePause();
          break;
          
        case 'RESET_MATCH':
          this.handleReset();
          break;
          
        default:
          console.warn('Unknown message type:', message);
      }
    } catch (error) {
      console.error('Error handling message:', error);
    }
  }
  
  private handleStart(): void {
    console.log('Starting match...');
    this.engine.startMatch();
    
    if (!this.loop.isRunning()) {
      this.loop.start();
    }
    
    this.broadcastSnapshot();
  }
  
  private handlePause(): void {
    console.log('Pausing match...');
    this.engine.pauseMatch();
    this.broadcastSnapshot();
  }
  
  private handleReset(): void {
    console.log('Resetting match...');
    this.engine.resetMatch();
    this.broadcastSnapshot();
  }
  
  private startSnapshotBroadcast(): void {
    this.snapshotIntervalId = setInterval(() => {
      // Enviar eventos de log
      const events = this.engine.getEvents();
      for (const event of events) {
        this.broadcast({
          type: 'EVENT_LOG',
          payload: event.message,
        });
      }
      
      // Enviar snapshot
      this.broadcastSnapshot();
      
      // Se a partida terminou, enviar mensagem de fim
      const state = this.engine.getSnapshot();
      if (state.status === 'finished' && state.winner) {
        this.broadcast({
          type: 'MATCH_ENDED',
          winner: state.winner,
          reason: state.reason || 'Match ended',
        });
      }
    }, SNAPSHOT_INTERVAL_MS);
  }
  
  private broadcastSnapshot(): void {
    const snapshot = this.engine.getSnapshot();
    this.broadcast({
      type: 'STATE_SNAPSHOT',
      payload: snapshot,
    });
  }
  
  private sendSnapshot(ws: WebSocket): void {
    const snapshot = this.engine.getSnapshot();
    this.send(ws, {
      type: 'STATE_SNAPSHOT',
      payload: snapshot,
    });
  }
  
  private broadcast(message: ServerMessage): void {
    const data = JSON.stringify(message);
    
    this.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    });
  }
  
  private send(ws: WebSocket, message: ServerMessage): void {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(message));
    }
  }
  
  close(): void {
    this.loop.stop();
    
    if (this.snapshotIntervalId) {
      clearInterval(this.snapshotIntervalId);
    }
    
    this.wss.close();
  }
}
