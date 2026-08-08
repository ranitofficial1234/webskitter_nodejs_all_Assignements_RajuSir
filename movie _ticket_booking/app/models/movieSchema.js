const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Movie name is required"],
      trim: true,
    },
    genre: {
      type: [String],
      required: [true, "Genre is required"],
    },
    language: {
      type: [String],
      required: [true, "Language is required"],
    },
    duration: {
      type: Number, // in minutes
      required: [true, "Duration is required"],
    },
    cast: {
      type: [String],
      required: [true, "Cast is required"],
    },
    director: {
      type: String,
      required: [true, "Director is required"],
      trim: true,
    },
    releaseDate: {
      type: Date,
      required: [true, "Release date is required"],
    },
    description: {
      type: String,
      trim: true,
    },
    posterUrl: {
      type: String,
      default: "",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Movie", movieSchema);