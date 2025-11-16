import type { DB_User, RoomUser } from '../database/database.ts';
import type { CreateGame } from '../types.ts';
import { generateId } from '../utils/generateId.ts';

let gameId = 0;

export function createGame(users: RoomUser[] | undefined, db: DB_User[]) {
  if (Array.isArray(users) && users.length === 2 && users.every((item) => item !== undefined)) {
    users.map((item) => {
      const currentUser = db.find((user) => user.username === item.name);
      console.log('SOME USER', currentUser);
      if (currentUser) {
        const object: CreateGame = {
          type: 'create_game',
          data: {
            idGame: (gameId += 1),
            idPlayer: generateId(5),
          },
          id: 0,
        };

        currentUser.ws.send(JSON.stringify({ ...object, data: JSON.stringify(object.data) }));
      }
    });

    console.log(`Game Was Created!`);
  }
}
