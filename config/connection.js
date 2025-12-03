const { mongoose } = require('mongoose');

const URI = process.env.MONGO_URI;

async function connectDB() {
  try {
    await mongoose.connect(URI, {
      maxPoolSize: 100,
      minPoolSize: 5,
      maxIdleTimeMS: 60000, // auto-close idle connections after 60s
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log(`Database connected`);
  } catch (error) {
    console.error(`Connection error: ${error}`);
    process.exit(1);
  }
}

module.exports = connectDB;
