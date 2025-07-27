import mongoose from 'mongoose';

export const connectDB = async () => {
  console.log("🛠 connectDB() function started");

  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000, // ⏳ Wait max 5 seconds
    });

    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ Error connecting to mongoose:", error.message);
    process.exit(1);
  }
};
