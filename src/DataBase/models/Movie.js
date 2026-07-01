const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: String,
  director: String,
  year: Number,
  genre: [String],
  rating: Number,
  plot: String,
  poster: String,
  imageURL: String,
  videoURL: String
});

module.exports = mongoose.model('Movie', movieSchema);
