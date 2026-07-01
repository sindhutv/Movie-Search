const mongoose = require('mongoose');
const Movie = require('./models/Movie'); // Make sure this path points to your schema
const moviesData = require('./movieData');

async function seedDatabase() {
  try {

    console.log("Connecting to MongoDB...");
    await mongoose.connect('mongodb://localhost:27017/moviesDB');
    console.log("Connected succesfully!");
    
    // 1. Wipe out ALL old documents so we don't get duplicates
    await Movie.deleteMany({});
    console.log("Old entries successfully removed!");

    // 2. Insert your clean data
    await Movie.insertMany(moviesData);
    console.log("Database seeded with fresh imageURL and videoURL fields!");
    
    mongoose.connection.close();
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}

seedDatabase();