import mongoose from 'mongoose';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// Connects with retries so the API can start before the database finishes booting.
export async function connectDB(uri, { attempts = 60, delay = 2000 } = {}) {
  mongoose.set('strictQuery', true);
  for (let i = 1; i <= attempts; i++) {
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
      console.log(`[api] MongoDB connected → ${mongoose.connection.host}/${mongoose.connection.name}`);
      return mongoose.connection;
    } catch (err) {
      if (i === 1 || i % 5 === 0) console.log(`[api] Waiting for MongoDB… (${err.message.split('\n')[0]})`);
      await wait(delay);
    }
  }
  throw new Error('Could not connect to MongoDB. Check MONGO_URI in server/.env');
}
