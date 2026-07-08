import mongoose from "mongoose";

const checkoutHistorySchema = new mongoose.Schema({

  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  propertyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "PGHostel"
  },

  amount: Number,

  paymentStatus: String,

  status: String,

  checkInTime: Date,

  checkOutTime: Date

}, { timestamps: true });

export default mongoose.model("CheckoutHistory", checkoutHistorySchema);