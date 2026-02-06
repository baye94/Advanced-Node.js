import { connect } from 'mongoose';
import { config } from 'dotenv';

config({ path: './.env' });

import { listen } from './app';

const DB = process.env.DATABASE || 'mongodb://localhost:27017/task-manager';

connect(DB)
  .then(() => console.log('DB connection successful!'))
  .catch(err => console.error('DB connection failed:', err));

const port = process.env.PORT || 3000;
const server = listen(port, () => {
  console.log(`App running on port ${port}...`);
});

process.on('unhandledRejection', err => {
  console.log('UNHANDLED REJECTION! 💥 Shutting down...');
  console.log(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});
