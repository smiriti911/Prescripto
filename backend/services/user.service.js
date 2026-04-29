import User from "../models/UserSchema.js";
import Bookings from "../models/BookingSchema.js";
import DoctorSchema from "../models/DoctorSchema.js";

export const updateUserService = async (id, data) => {
  const updatedUser = await User.findByIdAndUpdate(
    id,
    { $set: data },
    {
      new: true,
      runValidators: true, // ✅ enforce schema rules
    }
  ).select("-password"); // ✅ never return password

  return updatedUser;
};


export const deleteUserService = async (id) => {
  const deletedUser = await User.findByIdAndDelete(id);
  return deletedUser;
}

export const getSingleUserService = async (id) => {
  const singleUser = await User.findById(id).select("-password");
  return singleUser;
}

export const getAllUserService = async () => {
  const users = await User.find({}).select("-password");
  return users;
}


export const getUserProfileService = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error("USER_NOT_FOUND");
  }

  const { password, ...rest } = user._doc;
  return rest;
};


export const getMyAppointmentsService = async (userId) => {
  // 1️⃣ Get bookings of the user
  const bookings = await Bookings.find({ user: userId }).populate("doctor");

  if (!bookings || bookings.length === 0) {
    return { bookings: [], doctors: [] };
  }

  // 2️⃣ Extract unique doctor IDs
  const doctorIds = [
    ...new Set(bookings.map((booking) => booking.doctor._id)),
  ];

  // 3️⃣ Fetch doctors (without password)
  const doctors = await Doctor.find({
    _id: { $in: doctorIds },
  }).select("-password");

  return { bookings, doctors };
};