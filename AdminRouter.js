import express from "express";
import { getPendingOwners, updateUserStatus, getAdminEarnings, getAllBookingsForAdmin } from "../controllers/UserController.js";
import { getPendingProperty, updatePropertiesStatus } from "../controllers/PropertyController.js";
import { getAllMessages, replyToMessage } from "../controllers/ContactController.js";
const AdminRouter = express.Router();

//Routes
//-----OWNER APPROVAL------
AdminRouter.get('/owners/pending', getPendingOwners);
AdminRouter.put("/users/:id/status", updateUserStatus);

//----PROPERTY APPROVAL----
AdminRouter.get('/property/pending', getPendingProperty);
AdminRouter.put("/property/:id/status", updatePropertiesStatus);

//----GET EARNINGS AND ALL USERS BOOKINGS------
AdminRouter.get("/admin-earnings", getAdminEarnings);
AdminRouter.get("/bookings", getAllBookingsForAdmin);

//----GET ALL USER MESSAGES-------
AdminRouter.get("/messages", getAllMessages);
AdminRouter.post("/messages/:id/reply", replyToMessage);

export default AdminRouter;