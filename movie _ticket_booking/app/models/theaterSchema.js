const mongoose = require("mongoose");

const showSchema = new mongoose.Schema({
  movieId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Movie",
    required: true,
  },
  screenNumber: {
    type: Number,
    required: true,
  },
  showTimings: [
    {
      time: { type: String, required: true }, 
      date: { type: Date, required: true },
      totalSeats: { type: Number, required: true },
      availableSeats: { type: Number, required: true },
      price: { type: Number, required: true },
    },
  ],
});

const theaterSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Theater name is required"],
      trim: true,
    },
    location: {
      address: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
    },
    numberOfScreens: {
      type: Number,
      required: [true, "Number of screens is required"],
      min: 1,
    },
    shows: [showSchema],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Theater", theaterSchema);