// services/booking.service.js
import Booking from "../models/BookingSchema.js";
import Doctor from "../models/DoctorSchema.js";

export const createBookingService = async (
  userId,
  doctorId,
  appointmentDate,
  timeSlot
) => {
  const doctor = await Doctor.findById(doctorId);

  if (!doctor || doctor.isApproved !== "approved") {
    throw new Error("DOCTOR_NOT_AVAILABLE");
  }

  // ❌ prevent double booking
  const existingBooking = await Booking.findOne({
    doctor: doctorId,
    appointmentDate,
    timeSlot,
    status: { $ne: "cancelled" },
  });

  if (existingBooking) {
    throw new Error("SLOT_ALREADY_BOOKED");
  }

  const booking = await Booking.create({
    doctor: doctorId,
    user: userId,
    ticketPrice: doctor.ticketPrice,
    appointmentDate,
    timeSlot,
  });

  return booking;
};

export const getUserBookingsService = async (userId) => {
  return await Booking.find({ user: userId })
    .populate("doctor", "-password")
    .sort({ appointmentDate: -1 });
};

export const getDoctorBookingsService = async (doctorId) => {
  return await Booking.find({ doctor: doctorId })
    .populate("user", "-password")
    .sort({ appointmentDate: -1 });
};

export const updateBookingStatusService = async (bookingId, status) => {
  return await Booking.findByIdAndUpdate(
    bookingId,
    { status },
    { new: true }
  );
};


export const getUpcomingDoctorBookingsService = async (doctorId) => {
  return await Booking.find({
    doctor: doctorId,
    appointmentDate: { $gte: new Date() },
    status: { $ne: "cancelled" },
  })
    .populate("user", "name phone email")
    .sort({ appointmentDate: 1 });
};

