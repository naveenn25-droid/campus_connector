const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

let isConnected = false;
let mem;

async function connectDb(uri) {
  if (!uri) throw new Error("MONGODB_URI is required");
  if (isConnected) return;

  mongoose.set("strictQuery", true);
  try {
    await mongoose.connect(uri, { autoIndex: true });
  } catch (err) {
    // Dev-friendly fallback when MongoDB isn't running locally.
    if ((process.env.USE_IN_MEMORY_MONGO || "true").toLowerCase() !== "true") throw err;

    mem = await MongoMemoryServer.create();
    const memUri = mem.getUri("campus_connector");
    await mongoose.connect(memUri, { autoIndex: true });
  }

  isConnected = true;
}

module.exports = { connectDb };

