// controllers/booking.controller.js
import {
  createBookingService,
  getUserBookingsService,
  getDoctorBookingsService,
  updateBookingStatusService,
} from "../services/booking.service.js";

export const createBooking = async (req, res) => {
  try {
    const userId = req.userId;
    const { doctorId, appointmentDate, timeSlot } = req.body;

    const booking = await createBookingService(
      userId,
      doctorId,
      appointmentDate,
      timeSlot
    );

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      data: booking,
    });
  } catch (error) {
     console.error("CREATE BOOKING ERROR:", error);

    if (error.message === "DOCTOR_NOT_AVAILABLE") {
      return res.status(400).json({
        success: false,
        message: "Doctor not available",
      });
    }

    if (error.message === "SLOT_ALREADY_BOOKED") {
      return res.status(400).json({
        success: false,
        message: "This slot is already booked",
      });
    }

    res.status(500).json({

      success: false,
      message: "Failed to book appointment",
    });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const bookings = await getUserBookingsService(req.userId);

    res.status(200).json({
      success: true,
      data: bookings,
    });
  } catch {
    res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
    });
  }
};

export const getDoctorBookings = async (req, res) => {
  try {
    const bookings = await getDoctorBookingsService(req.userId);

    res.status(200).json({
      success: true,
      data: bookings,
    });
  } catch {
    res.status(500).json({
      success: false,
      message: "Failed to fetch doctor bookings",
    });
  }
};

export const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const bookingId = req.params.id;

    const updatedBooking = await updateBookingStatusService(
      bookingId,
      status
    );

    res.status(200).json({
      success: true,
      message: "Booking status updated",
      data: updatedBooking,
    });
  } catch {
    res.status(500).json({
      success: false,
      message: "Failed to update booking",
    });
  }
};


// controllers/booking.controller.js
import { getUpcomingDoctorBookingsService } from "../services/booking.service.js";

export const getUpcomingDoctorBookings = async (req, res) => {
  try {
    const doctorId = req.userId; // set by authenticate middleware

    const bookings = await getUpcomingDoctorBookingsService(doctorId);

    res.status(200).json({
      success: true,
      message: "Upcoming bookings fetched successfully",
      data: bookings,
    });
  } catch (error) {
    console.error("GET UPCOMING BOOKINGS ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch upcoming bookings",
    });
  }
};
