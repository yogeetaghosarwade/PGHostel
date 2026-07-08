import express from "express";
import { submitContactMessage, getMyMessages } from "../controllers/ContactController.js";

const ContactRouter = express.Router();

ContactRouter.post("/submit", submitContactMessage);
ContactRouter.get("/my-messages", getMyMessages);

export default ContactRouter;