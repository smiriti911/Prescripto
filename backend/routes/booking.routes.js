// routes/booking.routes.js
import express from "express";
import {
  createBooking,
  getMyBookings,
  getDoctorBookings,
  updateBookingStatus,
  getUpcomingDoctorBookings
} from "../controllers/booking.controller.js";
import { authenticate, restrict } from "../auth/verifyToken.js";

const router = express.Router();

// patient
router.post("/", authenticate, restrict(["patient"]), createBooking);
router.get("/my", authenticate, restrict(["patient"]), getMyBookings);

// doctor
router.get("/doctor", authenticate, restrict(["doctor"]), getDoctorBookings);
router.patch("/:id", authenticate, restrict(["doctor"]), updateBookingStatus);


router.get(
  "/doctor/upcoming",
  authenticate,
  restrict(["doctor"]),
  getUpcomingDoctorBookings
);

export default router;
