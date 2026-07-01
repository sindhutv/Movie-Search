const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Movie = require('./models/Movie');

const app = express();
app.use(cors());
app.use(express.json());

// connect to local MongoDB
mongoose.connect('mongodb://localhost:27017/moviesDB')
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

// routes
app.get('/movies', async (req, res) => {
  const movies = await Movie.find();
  res.json(movies);
});

app.post('/movies', async (req, res) => {
  const newMovie = new Movie(req.body);
  await newMovie.save();
  res.status(201).json(newMovie);
});

app.listen(5000, () => console.log("Server running on port 5000"));
