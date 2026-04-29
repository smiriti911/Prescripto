import Review from "../models/ReviewSchema.js";
import Doctor from "../models/DoctorSchema.js";

// get all reviews
export const getAllReviewsService = async (req, res) => {
  try{
     const reviews= await Review.find({});
     return reviews;
    res.status(200).json({
      success: true, 
      message: "Reviews fetched successfully",
      data: reviews,
    });

  }catch(err){

    res.status(404).json({
      success: false, 
      message: "Unsuccessfull in fetching reviews",
    });

  }
}


//create review service
export const createReviewService = async (reviewData) => {
  if (!reviewData.doctor) throw new Error("Doctor ID missing");
  if (!reviewData.user) throw new Error("User ID missing");

  const newReview = new Review(reviewData);
  const savedReview = await newReview.save();

  // Push review ID into doctor’s reviews array
  await Doctor.findByIdAndUpdate(reviewData.doctor, {
    $push: { reviews: savedReview._id }
  });

  return savedReview;
};