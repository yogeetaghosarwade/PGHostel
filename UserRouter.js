import express from "express";
import { forgotPassword, loginUser, registerUser, changePassword, getUserProfile, updateProfile } from "../controllers/UserController.js";

const UserRouter = express.Router();

UserRouter.post('/register',registerUser);
UserRouter.post('/login',loginUser);
UserRouter.post('/forgot-password',forgotPassword);
UserRouter.post("/change-password", changePassword);

// profile routes
 UserRouter.get('/profile', getUserProfile); 
 UserRouter.put('/profile', updateProfile);

export default UserRouter;