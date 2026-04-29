import { deleteUser, updateUser, getAllUser, getSingleUser, getUserProfile, getMyAppointments, updateMyProfile, deleteMyAccount } from "../controllers/user.controller.js";

import express , { Router } from 'express';
import { authenticate, restrict } from "../auth/verifyToken.js";

console.log("USER ROUTES LOADED");
const routes = Router();

/* ========= SELF (PATIENT) ========= */
routes.get(
  '/profile/me',
  authenticate,
  restrict(['patient']),
  getUserProfile
);

routes.put(
  '/profile/me',
  authenticate,
  restrict(['patient']),
  updateMyProfile
);

routes.delete(
  '/profile/me',
  authenticate,
  restrict(['patient']),
  deleteMyAccount
);

routes.get(
  '/appointments/my-appointments',
  authenticate,
  restrict(['patient']),
  getMyAppointments
);

/* ========= ADMIN ========= */
routes.get(
  '/',
  authenticate,
  restrict(['admin']),
  getAllUser
);

routes.get(
  '/:id',
  authenticate,
  restrict(['admin']),
  getSingleUser
);

routes.put(
  '/:id',
  authenticate,
  restrict(['admin']),
  updateUser
);

routes.delete(
  '/:id',
  authenticate,
  restrict(['admin']),
  deleteUser
);

export default routes;
