const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const dbConnect = async () => {
  try {
    const mongoUrl = process.env.MONGODB_URL;

    if (!mongoUrl) {
      throw new Error('MONGODB_URL is not defined in .env');
    }

    await mongoose.connect(mongoUrl);
    console.log('database connected successfully');
  } catch (error) {
    console.log('MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

module.exports = dbConnect;
