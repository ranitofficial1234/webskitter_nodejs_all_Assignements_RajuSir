const express=require('express')
const router=express.Router()
const auth =require("../middlewares/authMiddleware");
const bookingController =require("../controllers/bookingController");
const userController=require('../controllers/userController')

router.get("/movie/:movieId/theaters",bookingController.getTheatersByMovie);
router.post("/book",auth.protect,bookingController.bookTickets);
router.put("/cancel/:bookingId",auth.protect,bookingController.cancelBooking);
router.get("/history/:userId",auth.protect,bookingController.getBookingHistory);

router.patch('/update/:id',userController.updateUser)

module.exports=router