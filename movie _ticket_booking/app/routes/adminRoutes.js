const express = require("express");
const router = express.Router();

const auth = require("../middlewares/authMiddleware");
const adminController = require("../controllers/adminController");

router.post(
  "/add-movie",auth.protect,auth.adminOnly,adminController.addMovie);
router.post(
 "/theater",auth.protect,auth.adminOnly,adminController.addTheater);

router.post( "/assign-movie",auth.protect,auth.adminOnly,adminController.assignMovieToTheater
);

router.get("/movies",auth.protect,auth.adminOnly,adminController.getAllMovies);

router.put("/movie/:id", auth.protect,auth.adminOnly,adminController.updateMovie
);

router.delete("/movie/:id",auth.protect,auth.adminOnly,adminController.deleteMovie
);

module.exports = router;
