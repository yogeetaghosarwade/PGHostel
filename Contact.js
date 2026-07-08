import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema(
  {
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    name: String,
    email: String,
    subject: {
      type: String,
      enum: ["General", "Enquiry", "Complaint", "Other"],
    },
    message: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["guest","user", "owner"],
      default: "guest",
    },
    reply: {
      type: String,
      default: null,
    },
    repliedAt: {
      type: Date,
    },
    status: {
      type: String,
      enum: ["pending", "replied"],
      default: "pending",
    }
  },
  { timestamps: true }
);

export default mongoose.model("Contact", ContactSchema);