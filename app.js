const express = require('express');
const cors = require('cors');
// const db = require('./src/config/db'); // DB connection
require('dotenv').config();

// const mongoose = require('mongoose')
const connectDB = require('./src/config/mongdb');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'http://localhost:3001'],
  credentials: true,
}));
app.use(express.json());

const authRoutes = require('./src/routes/auth.routes');
app.use('/api', authRoutes);

app.get('/', (req, res) => {
  res.send('Hello World');
});

async function start() {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();