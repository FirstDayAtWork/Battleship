import { WebSocketServer } from 'ws';
import { regUser } from './register.ts';

export const createWS = (PORT: string | number) => {
  const wss = new WebSocketServer({ port: +PORT });

  console.log(`WebSocket server running on ws://localhost:${PORT}`);

  wss.on('connection', (ws) => {
    console.log('Client connected');

    ws.on('error', console.error);

    ws.on('message', async (message) => {
      console.log('received: %s', message);
      let data;

      try {
        data = JSON.parse(message.toString());

        if (data.type && data.type === 'reg') {
          const parsedData = JSON.parse(data.data);
          await regUser(parsedData, ws);
        }
      } catch (error) {
        console.log('Error', error);
      }
    });

    ws.on('close', () => {
      console.log('Client disconnected');
    });
  });
};
