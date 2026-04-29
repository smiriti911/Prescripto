import { updateUserService, deleteUserService, getSingleUserService, getAllUserService, getUserProfileService, getMyAppointmentsService } from "../services/user.service.js";


import Bookings from "../models/BookingSchema.js";


export const updateUser = async (req, res) => {
  const id = req.params.id;

  try {
    const updatedUser = await updateUserService(id, req.body);

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "failed to update user",
    });
  }
};

export const deleteUser = async (req, res) => {
  const id = req.params.id;

  try {
    const deletedUser = await deleteUserService(id);

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      user: deletedUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "failed to delete user",
    });
  }
};


export const getSingleUser = async (req, res) => {
  const id = req.params.id;

  try {
    const singleUser = await getSingleUserService(id);

    res.status(200).json({
      success: true,
      message: "User found successfully",
      user: singleUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "failed to get user",
    });
  }
};


export const getAllUser = async (req, res) => {


  try {
    const users = await getAllUserService();

    res.status(200).json({
      success: true,
      message: "Users found successfully",
      user: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "failed to get users",
    });
  }
};


export const getUserProfile = async (req, res) => {
  try {
    const userId = req.userId;

    const profile = await getUserProfileService(userId);

    return res.status(200).json({
      success: true,
      message: "Getting profile data",
      data: profile,
    });

  } catch (error) {

    if (error.message === "USER_NOT_FOUND") {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to get user profile",
    });
  }
};


export const getMyAppointments = async (req, res) => {
  try {
    const userId = req.userId;

    const { bookings, doctors } = await getMyAppointmentsService(userId);

    return res.status(200).json({
      success: true,
      message: "Appointments fetched successfully",
      data: {
        bookings,
        doctors,
      },
    });

  } catch (error) {
    console.error(error);
     
    return res.status(500).json({
      success: false,
      message: "Appointments could not be fetched",
    });
  }
};


export const updateMyProfile = async (req, res) => {

  try {
    const userId = req.userId;

    const allowedFields = ["name", "phone", "gender", "bloodType", "photo"];

    const updates = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const updatedUser = await updateUserService(userId, updates);

   return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: updatedUser,
    });
  } catch (error) {
     console.error("UPDATE PROFILE ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update profile",
    });
  }
};


export const deleteMyAccount = async (req, res) => {
  try {
    const userId = req.userId;

    await deleteUserService(userId);

    res.status(200).json({
      success: true,
      message: "Account deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete account",
    });
  }
};
