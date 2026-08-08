const Movie = require("../models/movieSchema");
const Theater = require("../models/theaterSchema");

class AdminController {
  async addMovie(req, res) {
    try {
      if (!req.user || req.user.role !== "admin") {
        return res.status(403).json({
          success: false,
          message: "Only admins can create movies",
        });
      }
      const { name, gener, language, duration, cast, director, releaseDate } =
        req.body;
      const movie = new Movie({
        name,
        gener,
        language,
        duration,
        cast,
        director,
        releaseDate,
      });
      await movie.save();

      res.status(201).json({
        success: true,
        message: "movie created successfully",
        movie: movie,
      });
    } catch (error) {
      res.status(500).json({
        sucess: false,
        message: error.message,
      });
    }
  }
  async addTheater(req, res) {
    try {
      const theater = await Theater.create(req.body);

      return res.status(201).json({
        success: true,
        message: "Theater added successfully",
        theater,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async assignMovieToTheater(req, res) {
    try {
      const { theaterId, movieId, screenNumber, showTimings } = req.body;

      const theater = await Theater.findById(theaterId);

      if (!theater) {
        return res.status(404).json({
          success: false,
          message: "Theater not found",
        });
      }

      const movie = await Movie.findById(movieId);

      if (!movie) {
        return res.status(404).json({
          success: false,
          message: "Movie not found",
        });
      }

      if (screenNumber > theater.numberOfScreens) {
        return res.status(400).json({
          success: false,
          message: "Invalid screen number",
        });
      }

      theater.shows.push({
        movieId,
        screenNumber,
        showTimings,
      });

      await theater.save();

      return res.status(201).json({
        success: true,
        message: "Movie assigned successfully",
        theater,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getAllMovies(req, res) {
    try {
      const movies = await Movie.find();

      const result = await Promise.all(
        movies.map(async (movie) => {
          const theaters = await Theater.find({
            "shows.movieId": movie._id,
          });

          const theaterData = theaters.map((theater) => {
            const matchedShows = theater.shows.filter(
              (show) => show.movieId.toString() === movie._id.toString()
            );

            return {
              theaterId: theater._id,
              theaterName: theater.name,
              city: theater.location.city,
              shows: matchedShows,
            };
          });

          return {
            movie,
            totalTheaters: theaters.length,
            theaters: theaterData,
          };
        })
      );

      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async updateMovie(req, res) {
    try {
      const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
        // new: true,
        runValidators: true,
        returnDocument: 'after'
      });

      if (!movie) {
        return res.status(404).json({
          success: false,
          message: "Movie not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Movie updated successfully",
        movie,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteMovie(req, res) {
    try {
      const movie = await Movie.findByIdAndDelete(req.params.id);

      if (!movie) {
        return res.status(404).json({
          success: false,
          message: "Movie not found",
        });
      }

      await Theater.updateMany(
        {},
        {
          $pull: {
            shows: {
              movieId: req.params.id,
            },
          },
        }
      );

      return res.status(200).json({
        success: true,
        message: "Movie deleted successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new AdminController();
