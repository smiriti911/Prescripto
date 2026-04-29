import {
  updateDoctorService,
  getAllDoctorService,
  getSingleDoctorService,
  deleteDoctorService,
  getDoctorProfileService,
} from "../services/doctor.service.js";

export const updateDoctor = async (req, res) => {
  const id = req.params.id;

  try {
    const updatedUser = await updateDoctorService(id, req.body);

    res.status(200).json({
      success: true,
      message: "Doctor updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "failed to update doctor",
    });
  }
};

export const deleteDoctor = async (req, res) => {
  const id = req.params.id;

  try {
    const deletedDoctor = await deleteDoctorService(id);

    res.status(200).json({
      success: true,
      message: "Doctor deleted successfully",
      user: deletedDoctor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "failed to delete Doctor",
    });
  }
};

export const getSingleDoctor = async (req, res) => {
  const id = req.params.id;

  try {
    const singleDoctor = await getSingleDoctorService(id);

    res.status(200).json({
      success: true,
      message: "Doctors found successfully",
      user: singleDoctor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "failed to get Doctors",
    });
  }
};

export const getAllDoctor = async (req, res) => {
  try {
    const { query } = req.query;
    let doctors;

    if (query) {
      doctors = await DoctorSchema.find({ isApproved: "approved", $or:[
        { name: { $regex: query, $options: "i" } },
        { specialization: { $regex: query, $options: "i" } },
      ] });
    } else {
      doctors = await getAllDoctorService();
    }

    res.status(200).json({
      success: true,
      message: "Doctors found successfully",
      user: doctors,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "failed to get doctors",
    });
  }
};


export const getDoctorProfile = async (req, res) => {
  try {
    const doctorId = req.userId; // set by auth middleware

    const doctorProfile = await getDoctorProfileService(doctorId);

    return res.status(200).json({
      success: true,
      message: "Doctor profile fetched successfully",
      data: doctorProfile,
    });

  } catch (error) {
    if (error.message === "DOCTOR_NOT_FOUND") {
      return res.status(404).json({
        success: false,
        message: "Doctor not found",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to fetch doctor profile",
    });
  }
};

