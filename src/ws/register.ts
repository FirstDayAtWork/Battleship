import { db } from '../database/database.ts';
import { postData } from '../database/methods.ts';
import type { RegRes } from '../types.ts';
import type { WebSocket } from 'ws';

export async function regUser(parsedData: { name: string; password: string }, ws: WebSocket) {
  const response = await postData(db, parsedData);
  const object: RegRes = {
    type: 'reg',
    data: response,
    id: 0,
  };
  ws.send(JSON.stringify({ ...object, data: JSON.stringify(object.data) }));
}
