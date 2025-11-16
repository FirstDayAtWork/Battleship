import { generateId } from '../utils/generateId.ts';
import type { DB_User, Room } from '../database/database.ts';

export function createRoom(rooms: Room[], name: string) {
  rooms.push({
    roomId: generateId(5),
    roomUsers: [
      {
        name: name,
        index: 1,
      },
    ],
  });
}
