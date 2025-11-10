const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_DB_URI);
    console.log("Database Connected");
  } catch (err) {
    console.error("Error while connecting database:", err);
  }
};

module.exports = connectDB;
