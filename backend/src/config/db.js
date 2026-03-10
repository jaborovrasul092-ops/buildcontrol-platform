const mongoose = require("mongoose");

async function connectDb() {
  const uri = process.env.MONGODB_URI;

  if (!uri || uri.includes("YOUR_CLUSTER_HOST") || uri.includes("xxxxx")) {
    console.warn("MongoDB URI is missing/placeholder. Starting in demo mode without database.");
    return false;
  }

  try {
    await mongoose.connect(uri);
    console.log("MongoDB connected");
    return true;
  } catch (error) {
    console.warn(`MongoDB connection failed (${error.message}). Starting in demo mode.`);
    return false;
  }
}

module.exports = { connectDb };
