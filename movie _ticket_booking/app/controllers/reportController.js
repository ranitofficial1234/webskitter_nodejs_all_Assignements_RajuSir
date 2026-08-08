const Booking = require("../models/bookingSchema");

class ReportController {

  async movieBookingReport(req, res) {
    try {

      const report =
        await Booking.aggregate([
          {
            $group: {
              _id: "$movieId",
              totalTickets: {
                $sum: "$numberOfTickets",
              },
            },
          },
          {
            $lookup: {
              from: "movies",
              localField: "_id",
              foreignField: "_id",
              as: "movie",
            },
          },
          {
            $unwind: "$movie",
          },
          {
            $project: {
              movieName: "$movie.name",
              totalTickets: 1,
            },
          },
        ]);

      res.status(200).json({
        success: true,
        report,
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async bookingsByTheater(req, res) {
    try {

      const report =
        await Booking.aggregate([
          {
            $group: {
              _id: {
                theaterId: "$theaterId",
                movieId: "$movieId",
                showTime: "$showTime",
              },
              totalTickets: {
                $sum: "$numberOfTickets",
              },
            },
          },
          {
            $lookup: {
              from: "theaters",
              localField:
                "_id.theaterId",
              foreignField: "_id",
              as: "theater",
            },
          },
          {
            $lookup: {
              from: "movies",
              localField:
                "_id.movieId",
              foreignField: "_id",
              as: "movie",
            },
          },
          {
            $unwind: "$theater",
          },
          {
            $unwind: "$movie",
          },
          {
            $project: {
              theaterName:
                "$theater.name",
              movieName:
                "$movie.name",
              showTime:
                "$_id.showTime",
              totalTickets: 1,
            },
          },
        ]);

      res.status(200).json({
        success: true,
        report,
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new ReportController();