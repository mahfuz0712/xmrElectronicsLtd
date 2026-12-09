import mongoose from 'mongoose';
import { connectMongoDB } from 'nexus-backend';

export async function connectDatabase(): Promise<void> {
  mongoose.set('strictQuery', true);

  if (process.env.NODE_ENV === 'production') {
    const { DB_SUBDOMAIN, DB_USERNAME, DB_PASSWORD, DB_CLUSTER, DB_NAME } = process.env;
    const missing = [
      ['DB_SUBDOMAIN', DB_SUBDOMAIN],
      ['DB_USERNAME', DB_USERNAME],
      ['DB_PASSWORD', DB_PASSWORD],
      ['DB_CLUSTER', DB_CLUSTER],
      ['DB_NAME', DB_NAME],
    ].filter(([, value]) => !value).map(([key]) => key);

    if (missing.length) {
      throw new Error(`Missing MongoDB Atlas configuration: ${missing.join(', ')}`);
    }

    // Nexus Backend's helper builds the Atlas SRV URI from these five values.
    const connection = await connectMongoDB({
      subDomain: DB_SUBDOMAIN!,
      userName: DB_USERNAME!,
      password: DB_PASSWORD!,
      cluster: DB_CLUSTER!,
      dbName: DB_NAME!,
    });

    if (!connection) {
      throw new Error('Unable to connect to MongoDB Atlas.');
    }
    return;
  }

  // Local development uses the Docker-hosted MongoDB URI.
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/xmr_electronics';
  await mongoose.connect(mongoUri);
  console.info(`MongoDB connected: ${mongoose.connection.host}`);
}
