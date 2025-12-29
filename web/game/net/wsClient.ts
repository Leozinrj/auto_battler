import { GameState, ClientMessage, ServerMessage } from '../types';

// ============================================================================
// WEBSOCKET CLIENT
// ============================================================================

export class GameClient {
  private ws: WebSocket | null = null;
  private url: string;
  private reconnectInterval: number = 3000;
  private reconnectTimer: NodeJS.Timeout | null = null;
  
  public onStateUpdate: ((state: GameState) => void) | null = null;
  public onLog: ((message: string) => void) | null = null;
  public onConnectionChange: ((connected: boolean) => void) | null = null;
  
  constructor(url: string) {
    this.url = url;
  }
  
  connect(): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      return;
    }
    
    try {
      this.ws = new WebSocket(this.url);
      
      this.ws.onopen = () => {
        console.log('Connected to game server');
        if (this.onConnectionChange) {
          this.onConnectionChange(true);
        }
        
        // Limpar timer de reconexão
        if (this.reconnectTimer) {
          clearTimeout(this.reconnectTimer);
          this.reconnectTimer = null;
        }
      };
      
      this.ws.onmessage = (event) => {
        this.handleMessage(event.data);
      };
      
      this.ws.onclose = () => {
        console.log('Disconnected from game server');
        if (this.onConnectionChange) {
          this.onConnectionChange(false);
        }
        
        // Tentar reconectar
        this.scheduleReconnect();
      };
      
      this.ws.onerror = (error) => {
        console.error('WebSocket error:', error);
      };
    } catch (error) {
      console.error('Failed to connect:', error);
      this.scheduleReconnect();
    }
  }
  
  disconnect(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }
  
  private scheduleReconnect(): void {
    if (this.reconnectTimer) return;
    
    this.reconnectTimer = setTimeout(() => {
      console.log('Attempting to reconnect...');
      this.connect();
    }, this.reconnectInterval);
  }
  
  private handleMessage(data: string): void {
    try {
      const message: ServerMessage = JSON.parse(data);
      
      switch (message.type) {
        case 'STATE_SNAPSHOT':
          if (this.onStateUpdate) {
            this.onStateUpdate(message.payload);
          }
          break;
          
        case 'EVENT_LOG':
          if (this.onLog) {
            this.onLog(message.payload);
          }
          break;
          
        case 'MATCH_ENDED':
          if (this.onLog) {
            this.onLog(`🏆 VITÓRIA DO TIME ${message.winner}! ${message.reason}`);
          }
          break;
      }
    } catch (error) {
      console.error('Error handling message:', error);
    }
  }
  
  private send(message: ClientMessage): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    }
  }
  
  sendStart(): void {
    this.send({ type: 'START_MATCH' });
  }
  
  sendPause(): void {
    this.send({ type: 'PAUSE_MATCH' });
  }
  
  sendReset(): void {
    this.send({ type: 'RESET_MATCH' });
  }
}
