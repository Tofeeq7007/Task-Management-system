import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true, index: true },
    password: String, // only for email/password users
    avatar: {
      type:String,
      default:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_nLCu85ayoTKwYw6alnvrockq5QBT2ZWR2g&s"
    },

    authProvider: {
      type: String,
      enum: ["google", "local"],
      default: "local",
      required: true
    },

    googleId: String // only if google auth
  },
  { timestamps: true }
);
const UserModel = mongoose.model("User", userSchema);
export default UserModel;
