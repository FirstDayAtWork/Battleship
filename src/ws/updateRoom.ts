import type { DB_User, Room } from '../database/database.ts';
import type { UpdateRoom } from '../types.ts';

export function updateRoom(rooms: Room[], db: DB_User[]) {
  const object: UpdateRoom = {
    type: 'update_room',
    data: rooms,
    id: 0,
  };

  db.map((user) => {
    user.ws.send(JSON.stringify({ ...object, data: JSON.stringify(object.data) }));
  });
}
