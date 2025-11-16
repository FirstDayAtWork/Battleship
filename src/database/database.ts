import type { WebSocket } from 'ws';

export type DB_User = {
  username: string;
  password: string;
  ws: WebSocket;
};

export type Winners = {
  name: string;
  wins: number;
};

export type Room = {
  roomId: number | string;
  roomUsers: RoomUser[];
};

export type RoomUser = {
  name: string;
  index: number | string;
};

export const db: DB_User[] = [];

export const winners: Winners[] = [];

export const rooms: Room[] = [];
