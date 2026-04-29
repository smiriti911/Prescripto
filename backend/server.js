
import dotenv from 'dotenv';

import app from './app.js';
import http from 'http';
import connect from './db/db.js';

dotenv.config();

connect();
const server = http.createServer(app);


const port= process.env.PORT|| 3000;



server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
