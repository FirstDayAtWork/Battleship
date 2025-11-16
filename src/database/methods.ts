import type { RegData } from '../types.ts';
import type { DB_User } from './database.ts';
import type { WebSocket } from 'ws';

export function getData(db: DB_User[]) {}

export async function postData(
  db: DB_User[],
  data: {
    name: string;
    password: string;
  },
  ws: WebSocket,
): Promise<RegData> {
  return new Promise((resolve, reject) => {
    if (db.find((item) => item.username === data.name)) {
      return reject(`User ${data.name} already exist`);
    }

    if (data.name.length < 5 || data.password.toString().length < 5) {
      return reject('Invalid Username or Password');
    }

    resolve('Success');
  })
    .then((message) => {
      db.push({ username: data.name, password: data.password, ws });
      console.log(message);
      const index = db.findIndex((item) => item.username === data.name);
      return {
        name: data.name,
        index: index,
        error: false,
        errorText: '',
      };
    })
    .catch((error: string) => {
      console.log(error);
      return {
        name: data.name,
        index: '',
        error: true,
        errorText: error,
      };
    });
}
