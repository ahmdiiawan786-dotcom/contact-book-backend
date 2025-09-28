const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const authRoutes = require('../routes/auth');
const contactRoutes = require('../routes/contacts');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
const MONGO_URI = process.env.MONGO_URI;
console.log(":MONGO_URI:", MONGO_URI)
// Routes
app.get('/', (req, res) => {
  try {
    res.json({message: "Server runnign",
              mongo_uri: MONGO_URI
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/contacts', contactRoutes);

// MongoDB connection


mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });

// Export the Express app for Vercel
module.exports = app;
