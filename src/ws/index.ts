import { WebSocketServer } from 'ws';
import { regUser } from './register.ts';
import { db, rooms, winners } from '../database/database.ts';
import { updateRoom } from './updateRoom.ts';
import { createRoom } from './createRoom.ts';
import type { Client, RoomIndex } from '../types.ts';
import { updateWinners } from './updateWinners.ts';
import { addUserToRoom } from './addUserToRoom.ts';
import { createGame } from './createGame.ts';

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
        const curretUser = db.find((user) => user.ws === ws);

        switch (data.type) {
          case 'reg':
            const parsedData: Client = JSON.parse(data?.data ?? '');
            await regUser(parsedData, ws, db);
            updateRoom(rooms, db);
            updateWinners(winners, db);
            break;
          case 'update_room':
            updateRoom(rooms, db);
            break;
          case 'create_room':
            createRoom(rooms, curretUser?.username ?? '');
            updateRoom(rooms, db);
            break;
          case 'add_user_to_room':
            const roomIndex: RoomIndex = JSON.parse(data?.data ?? '');
            const users = addUserToRoom(rooms, roomIndex.indexRoom, curretUser);
            updateRoom(rooms, db);
            createGame(users, db);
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
