import { deleteDoctor, getAllDoctor, getSingleDoctor, updateDoctor, getDoctorProfile,  } from "../controllers/doctor.controller.js";

import express , { Router } from 'express';
import { authenticate, restrict } from "../auth/verifyToken.js";
import reviewRoutes from "./review.routes.js";
import { get } from "mongoose";




const routes= Router();



routes.get('/', authenticate, restrict(['admin', 'patient']), getAllDoctor);
routes.put('/:id', authenticate, restrict(['doctor']), updateDoctor);
routes.delete('/:id', authenticate, restrict(['doctor']), deleteDoctor);
routes.get('/:id', authenticate, restrict(['doctor']), getSingleDoctor);



//nested routes

routes.use('/:doctorId/reviews', reviewRoutes);

routes.get('/profile/me', authenticate, restrict(['doctor']), getDoctorProfile);

export default routes;

