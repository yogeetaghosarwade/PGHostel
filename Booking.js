import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  propertyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "PGHostel",
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "confirmed", "rejected", "checked_out"],
    default: "pending",
  },
  paymentStatus: {
  type: String,
  enum: ["pending", "approval_pending", "paid", "rejected"],
  default: "pending",
},
  adminCommission: Number,
  ownerAmount: Number,
  isSettlementDone: {
  type: Boolean,
  default: false
},
isCheckedIn: {
  type: Boolean,
  default: false
},

checkInTime: {
  type: Date
},

isCheckedOut: {
  type: Boolean,
  default: false
},

checkOutTime: {
  type: Date
}
}, { timestamps: true });

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;   