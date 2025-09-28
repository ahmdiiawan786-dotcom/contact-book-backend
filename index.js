const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();
const authRoutes = require('./routes/auth');
const contactRoutes = require('./routes/contacts');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/',(req, res) => {
  try {
    res.send("hello worl");
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
})

app.use('/api/auth', authRoutes);
app.use('/api/contacts', contactRoutes);



const PORT = process.env.PORT
const MONGO = process.env.MONGO_URI;
console.log(":MONGO_URI:", MONGO)

mongoose.connect(MONGO)
  .then(()=> {
    console.log('MongoDB connected');
    app.listen(PORT, ()=> console.log('Server running on port', PORT));
  })
  .catch(err => {
    console.error('Mongo connect error', err);
  });
