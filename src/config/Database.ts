import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

export class Database {
  private static instance: Database;

  private constructor() {}

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  public async connect(): Promise<void> {
    if (mongoose.connection.readyState >= 1) {
      return;
    }

    try {
      const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/causal_funnel';
      await mongoose.connect(uri);
      console.log('⚡ [Database] MongoDB successfully connected via Singleton.');
    } catch (error) {
      console.error('[Database] Connection failed:', error);
      process.exit(1);
    }
  }
}