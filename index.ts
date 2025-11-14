import { httpServer } from './src/http_server/index.ts'
import 'dotenv/config';

const HTTP_PORT = process.env.HTTP_PORT || 1488;

console.log(`Start static http server on the ${HTTP_PORT} port!`);
httpServer.listen(HTTP_PORT);
