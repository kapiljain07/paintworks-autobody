import mongoose from "mongoose";

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI?.trim();

  // Email-only mode: MongoDB is intentionally disabled. Skip silently —
  // the controller routes bookings directly to email instead.
  if (!uri) {
    console.log(
      "📧 Running in EMAIL-ONLY mode (MONGODB_URI unset). Bookings will be emailed, not stored."
    );
    return;
  }

  try {
    mongoose.set("strictQuery", true);
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000,
    });
    console.log(`🗄️  MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    // Do not crash the app — controller will return a clear error response.
  }
};
