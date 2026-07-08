import express from "express";
import {
  createBooking,
  getBookingById,
  requestPayment,
  getUserBookings,
  getOwnerBookingsAndProfit,
  ownerApprovePayment,
  ownerRejectPayment,
  checkInBooking,
  checkoutBooking,
  getCheckoutHistory,
  getCheckedInUsers
} from "../controllers/BookingController.js";

const BookingRouter = express.Router();

// Create booking
BookingRouter.post("/create", createBooking);

// Get all bookings of a user
BookingRouter.get("/user/:userId", getUserBookings);

// Owner bookings + profit
BookingRouter.get("/owner/:ownerId", getOwnerBookingsAndProfit);


// Process payment
BookingRouter.post("/request-payment/:bookingId", requestPayment);

BookingRouter.post("/owner-approve/:bookingId", ownerApprovePayment);

BookingRouter.post("/owner-reject/:bookingId", ownerRejectPayment);

// Get booking details (for payment page)
BookingRouter.get("/:bookingId", getBookingById);

BookingRouter.post("/checkout/:bookingId", checkoutBooking);

BookingRouter.post("/checkin/:bookingId", checkInBooking);

BookingRouter.get("/checkout-history/:ownerId", getCheckoutHistory);

BookingRouter.get("/checked-in/:ownerId", getCheckedInUsers);

export default BookingRouter;