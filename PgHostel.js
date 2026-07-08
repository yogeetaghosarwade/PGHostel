import mongoose from "mongoose";

const pgHostelSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ["PG", "Hostel"], required: true },
    gender: { type: String, enum: ["Boys", "Girls", "Co-ed"], required: true },

    roomType: { type: String, enum: ["Single", "Double", "Triple"] },

    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String },
    pincode: { type: String },

    rent: { type: Number, required: true },

    totalBeds: {
      type: Number,
      required: true
    },

    availableBeds: {
      type: Number,
      required: true
    },

    amenities: { type: [String], default: [] },
    rules: { type: [String], default: [] },

    contact: { type: String, required: true },
    description: { type: String },

    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },

    images: { type: [String], default: [] },

    reviewVideo: {
  type: String,
  default: ""
},
bookedUsers: {
  type: [mongoose.Schema.Types.ObjectId],
  ref: "User",
  default: []
},
    // 👇 owner is a User (role = owner)
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected",],
      default: "pending", // ✅ admin approval required
    },
  },
  { timestamps: true }
);

const PGHostel = mongoose.model("PGHostel", pgHostelSchema);
export default PGHostel;
