import type { UpdateWinners } from '../types.ts';
import type { DB_User, Winners } from '../database/database.ts';

export function updateWinners(winners: Winners[], db: DB_User[]) {
  const object: UpdateWinners = {
    type: 'update_winners',
    data: winners,
    id: 0,
  };

  db.map((user) => {
    user.ws.send(JSON.stringify({ ...object, data: JSON.stringify(object.data) }));
  });
}
