import Doctor from "../models/DoctorSchema.js";

export const updateDoctorService = async (id, data) => {
  const updatedDoctor = await Doctor.findByIdAndUpdate(
    id,
    { $set: data },
    { new: true }
  );
  return updatedDoctor;
};


export const deleteDoctorService = async (id) => {
  const deletedDoctor = await Doctor.findByIdAndDelete(id);
  return deletedDoctor;
}

export const getSingleDoctorService = async (id) => {
  const singleDoctor = await Doctor.findById(id).populate("reviews").select("-password");
  return singleDoctor;
}

export const getAllDoctorService = async () => {
  const doctors = await Doctor.find({isApproved: "approved"}).select("-password");
  return doctors;
}

export const getDoctorProfileService = async (doctorId) => {
  const doctor = await Doctor.findById(doctorId);

  if (!doctor) {
    throw new Error("DOCTOR_NOT_FOUND");
  }

  const { password, ...rest } = doctor._doc;
  return rest;
};


