import express, {Router} from "express";
import { getAllReviewsController, createReviewController } from "../controllers/review.controller.js";
import { authenticate, restrict } from "../auth/verifyToken.js";

const routes= Router({mergeParams:true});

routes.route('/').get(getAllReviewsController).post(authenticate, restrict(['patient']), createReviewController);

export default routes;