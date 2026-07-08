import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  contact: {
    type: String,
    required: true,
    minlength:10,
    maxlength:10,
  },
  password: {
    type: String,
    required: true,
  },
  walletBalance: {
  type: Number,
  default: 0,
  },
  role: {
    type: String,
    enum: ["user", "owner", "admin"], 
    default: "user",
  },
  status: {
    type: String,
    enum: ["pending", "active", "rejected"],
    default: "pending",
  }
}, 
  {
    timestamps: true,
  }
);

// hash password
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

const User = mongoose.model("User", userSchema);
export default User;
