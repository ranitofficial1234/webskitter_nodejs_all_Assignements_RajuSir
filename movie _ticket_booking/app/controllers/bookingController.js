const Booking = require("../models/bookingSchema");
// const Movie = require("../models/movieSchema");
const Theater = require("../models/theaterSchema");

class BookingController {

  async getTheatersByMovie(req, res) {
    try {
      const { movieId } = req.params;

      const theaters = await Theater.find({
        "shows.movieId": movieId,
      }).populate("shows.movieId", "name");

      const result = theaters.map((theater) => ({
        theaterId: theater._id,
        theaterName: theater.name,
        location: theater.location,
        shows: theater.shows
          .filter(
            (show) =>
              show.movieId._id.toString() === movieId
          )
          .map((show) => ({
            screenNumber: show.screenNumber,
            showTimings: show.showTimings,
          })),
      }));

      res.status(200).json({
        success: true,
        theaters: result,
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async bookTickets(req, res) {
    try {
      const {
        userId,
        movieId,
        theaterId,
        screenNumber,
        showDate,
        showTime,
        numberOfTickets,
      } = req.body;

      const theater = await Theater.findById(theaterId);

      if (!theater) {
        return res.status(404).json({
          success: false,
          message: "Theater not found",
        });
      }

      const show = theater.shows.find(
        (s) =>
          s.movieId.toString() === movieId &&
          s.screenNumber === screenNumber
      );

      if (!show) {
        return res.status(404).json({
          success: false,
          message: "Show not found",
        });
      }

      const timing = show.showTimings.find(
        (t) =>
          t.time === showTime &&
          new Date(t.date).toDateString() ===
            new Date(showDate).toDateString()
      );

      if (!timing) {
        return res.status(404).json({
          success: false,
          message: "Show timing not found",
        });
      }

      if (timing.availableSeats < numberOfTickets) {
        return res.status(400).json({
          success: false,
          message: "Not enough seats available",
        });
      }

      timing.availableSeats -= numberOfTickets;

      const totalAmount =
        numberOfTickets * timing.price;

      const bookingReference =
        "BK-" + Date.now();

      const booking = await Booking.create({
        userId,
        movieId,
        theaterId,
        screenNumber,
        showDate,
        showTime,
        numberOfTickets,
        totalAmount,
        bookingReference,
      });

      await theater.save();

      res.status(201).json({
        success: true,
        message: "Booking successful",
        booking,
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async cancelBooking(req, res) {
    try {
      const { bookingId } = req.params;

      const booking =
        await Booking.findById(bookingId);

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Booking not found",
        });
      }

      if (booking.status === "cancelled") {
        return res.status(400).json({
          success: false,
          message: "Booking already cancelled",
        });
      }

      const theater =
        await Theater.findById(
          booking.theaterId
        );

      const show = theater.shows.find(
        (s) =>
          s.movieId.toString() ===
            booking.movieId.toString() &&
          s.screenNumber ===
            booking.screenNumber
      );

      const timing = show.showTimings.find(
        (t) =>
          t.time === booking.showTime &&
          new Date(t.date).toDateString() ===
            new Date(
              booking.showDate
            ).toDateString()
      );

      timing.availableSeats +=
        booking.numberOfTickets;

      booking.status = "cancelled";

      await theater.save();
      await booking.save();

      res.status(200).json({
        success: true,
        message:
          "Booking cancelled successfully",
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getBookingHistory(req, res) {
    try {
      const { userId } = req.params;

      const bookings =
        await Booking.find({
          userId,
        })
          .populate("movieId", "name")
          .populate("theaterId", "name");

      res.status(200).json({
        success: true,
        bookings,
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new BookingController();