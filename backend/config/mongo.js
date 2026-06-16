const mongoose = require('mongoose');

const connectMongo = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is missing in environment variables');

  mongoose.set('strictQuery', true);

  // Prevent OverwriteModelError in watch mode
  mongoose.connection.on('error', (err) => {
    console.error('MongoDB connection error:', err);
  });

  await mongoose.connect(uri);
  console.log('Connected to MongoDB');
};

module.exports = { connectMongo };

