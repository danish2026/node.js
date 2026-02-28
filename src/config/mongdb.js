// mongodb.js

// const mongoose = require("mongoose");
require('dotenv').config();
const mongoose = require('mongoose');


const connectDB = async () => {

    const mongoURI = process.env.MONGODB_URI;
  try {
    if(!mongoURI) {
        throw new Error('MONGODB_URI is not defined');
    }
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected Successfully ✅");
  } catch (error) {
    console.error("MongoDB Connection Failed ❌", error);
    throw error; // Rethrow so server does not start without DB
  }
};

module.exports = connectDB;