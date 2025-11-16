import { httpServer } from './src/http_server/index.ts';
import { createWS } from './src/ws/index.ts';
import 'dotenv/config';

const HTTP_PORT = process.env.HTTP_PORT || 1488;
const WS_PORT = process.env.WS_PORT || 3001;

console.log(`Start static http server on the ${HTTP_PORT} port!`);
httpServer.listen(HTTP_PORT);
createWS(WS_PORT);
