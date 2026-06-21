const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Movie name is required"],
      trim: true,
    },
    director: {
      type: String,
      required: [true, "Director name is required"],
      trim: true,
    },
    genre: {
      type: String,
      required: [true, "Genre is required"],
      enum: [
        "Action",
        "Comedy",
        "Drama",
        "Horror",
        "Sci-Fi",
        "Romance",
        "Thriller",
        "Animation",
        "Documentary",
        "Other",
      ],
    },
    releaseYear: {
      type: Number,
      required: [true, "Release year is required"],
      min: [1888, "Year must be 1888 or later"],
      max: [new Date().getFullYear() + 2, "Year too far in the future"],
    },
    rating: {
      type: Number,
      required: [true, "Rating is required"],
      min: [1, "Rating must be between 1 and 10"],
      max: [10, "Rating must be between 1 and 10"],
    },
  },
  { timestamps: true }
);

// "movie" → collection name will be "movies" in Atlas
const Movie = mongoose.model("movie", movieSchema);
module.exports = Movie;
