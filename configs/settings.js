const { mongoose } = require("mongoose");
require("dotenv").config();

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "https://equivestmarket.com",
  "https://www.equivestmarket.com", // ADD THIS
  "https://admin.equivestmarket.com",
  "https://equivest.trustserver.cloud",
];

const DATABASE_URI = process.env.DATABASE_URI;

async function connectDB() {
  try {
    await mongoose.connect(DATABASE_URI);
    console.log("Database connection established.");
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    process.exit(1);
  }
}

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    console.warn("CORS BLOCKED:", {
      origin,
      timestamp: new Date().toISOString(),
    });

    return callback(null, false);
  },

  credentials: true,
  optionsSuccessStatus: 200,
};

module.exports = { connectDB, corsOptions };
