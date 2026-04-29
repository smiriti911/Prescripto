// controllers/reviewController.js
import { getAllReviewsService, createReviewService } from "../services/review.service.js";


//get all reviews controller
export const getAllReviewsController = async (req, res) => {
  try {
    const reviews = await getAllReviewsService();

    res.status(200).json({
      success: true,
      message: "Reviews fetched successfully",
      data: reviews,
    });
  } catch (err) {
    console.error("Error fetching reviews:", err);

    res.status(404).json({
      success: false,
      message: "Unsuccessful in fetching reviews",
    });
  }
};


// create review controller
// controllers/reviewController.js

export const createReviewController = async (req, res) => {
  try {
    // Build review data from req
    const reviewData = {
      ...req.body,
      doctor: req.body.doctor || req.params.doctorId,
      user: req.body.user || req.userId,
    };

    const savedReview = await createReviewService(reviewData);

    res.status(200).json({
      success: true,
      message: "Review created successfully",
      data: savedReview,
    });

  } catch (err) {
    console.error("Review creation error:", err);

    res.status(500).json({
      success: false,
      message: "Failed to create review",
    });
  }
};
