import type { Room, Winners } from './database/database.ts';

export type RegReq = {
  type: 'reg';
  data: {
    name: string;
    password: string;
  };
  id: number;
};

export type RegRes = {
  type: 'reg';
  data: RegData;
  id: 0;
};

export type RegData = {
  name: string;
  index: number | string;
  error: boolean;
  errorText: string;
};

export type UpdateRoom = {
  type: 'update_room';
  data: Room[];
  id: 0;
};

export type UpdateWinners = {
  type: 'update_winners';
  data: Winners[];
  id: 0;
};

export type Client = {
  name: string;
  password: string;
};

export type RoomIndex = {
  indexRoom: number | string;
};

export type CreateGame = {
  type: 'create_game';
  data: GameData;
  id: 0;
};

export type GameData = {
  idGame: number | string;
  idPlayer: number | string;
};
