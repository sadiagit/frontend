import mongoose, {ConnectOptions} from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/todo_db";

if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}

let cached = global.mongoose;
if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect(): Promise<any> {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts: ConnectOptions = {
      bufferCommands: false,
      maxIdleTimeMS: 10000,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 20000,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongooseInstance) => {
      console.log("MongoDB connected successfully");
      return mongooseInstance;
    }).catch((error) => {
      const errMsg = error instanceof Error ? error.message : String(error);
      console.error("MongoDB connection error:", errMsg, error);
      throw new Error("Failed to connect to MongoDB: " + errMsg);
    });
  }

  try {
    cached.conn = await cached.promise;
  }
  catch (error) {
    const errMsg = error instanceof Error ? error.message : String(error);
    console.error("MongoDB connection failed:", errMsg, error);
    throw new Error("Failed to connect to MongoDB: " + errMsg);
  }
  return cached.conn;
}
export default dbConnect;

