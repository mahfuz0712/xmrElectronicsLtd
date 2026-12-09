import 'dotenv/config';
import app from './app.js';
import { connectDatabase } from './config/database.js';

const port = Number(process.env.PORT || 5000);
const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  throw new Error('MONGODB_URI is required. Check your backend/.env file.');
}

async function startServer() {
  try {
    await connectDatabase(mongoUri);
    app.listen(port, '0.0.0.0', () => {
      console.info(`XMR Electronics API listening on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

void startServer();
