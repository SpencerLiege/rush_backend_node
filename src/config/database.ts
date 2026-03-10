// config/database.ts// types/mongoose.d.ts (or placed directly in your db file)
import mongoose from 'mongoose';

// Define the structure of the cached object
interface MongooseCache {
  conn: mongoose.Connection | null;
  promise: Promise<mongoose.Mongoose> | null;
}

// Extend the global object to hold our cache
declare global {
  var mongoose: MongooseCache;
}


// 1. Get the connection URI from environment variables
const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

// 2. Initialize the cache object
// We use 'global' to ensure the cache persists across hot-reloads and serverless function calls.
let cached = global.mongoose;

if (!cached) {
  // If the cache doesn't exist yet, initialize it
  cached = global.mongoose = { conn: null, promise: null };
}

/**
 * Connects to MongoDB, utilizing a global cache to reuse the connection.
 * @returns {Promise<mongoose.Connection>} The Mongoose Connection.
 */
export default async function connectDB(): Promise<mongoose.Connection> {
  if (!MONGODB_URI) {
    throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
  }
  // 3. Check for existing connection
  if (cached.conn) {
    console.log("✅ Using cached database connection.");
    return cached.conn;
  }

  // 4. Check for ongoing connection attempt
  if (!cached.promise) {
    // Define the options for the connection
    const opts = {
      bufferCommands: false, // Recommended for serverless environments
    };

    // Start the connection attempt and save the promise
    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongooseInstance) => {
      console.log("🚀 New database connection established.");
      return mongooseInstance;
    });
  }

  // 5. Wait for the connection promise to resolve
  try {
    const mongooseInstance = await cached.promise;
    // Store the resolved connection object for future reuse (use mongooseInstance.connection)
    cached.conn = mongooseInstance.connection;
    return mongooseInstance.connection;
  } catch (e) {
    // If connection fails, clear the promise so a new attempt can be made
    cached.promise = null;
    throw e;
  }
}