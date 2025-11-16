import { WebSocketServer } from 'ws';
import { regUser } from './register.ts';
import { db, rooms } from '../database/database.ts';
import { updateRoom } from './updateRoom.ts';
import { createRoom } from './createRoom.ts';
import type { Client } from '../types.ts';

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

        switch (data.type) {
          case 'reg':
            const parsedData: Client = JSON.parse(data?.data ?? '');
            await regUser(parsedData, ws, db);
            updateRoom(rooms, db);
            break;
          case 'update_room':
            updateRoom(rooms, db);
            break;
          case 'create_room':
            const currentUsername = db.find((user) => user.ws === ws)?.username ?? '';
            createRoom(rooms, currentUsername);
            updateRoom(rooms, db);
            break;
          default:
            break;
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
