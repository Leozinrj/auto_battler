import { WSServer } from './net/wsServer';

// ============================================================================
// ENTRY POINT DO SERVIDOR
// ============================================================================

console.log('='.repeat(60));
console.log('AUTO BATTLER - GAME SERVER');
console.log('='.repeat(60));

const server = new WSServer();

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down server...');
  server.close();
  process.exit(0);
});
