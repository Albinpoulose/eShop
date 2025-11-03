import mongoose from "mongoose";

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
  age :{
    type: Number,
    required: true  
  }
//   password: {
//     type: String,
//     required: true,
//   },
//   phoneNumber: {
//     type: String,
//     required: true,
//   },
//   address: {
//     type: String,
//     required: true,
//   },
//   profilePicture: {
//     type: String,
//     default:
//       "https://www.pngall.com/wp-content/uploads/5/Avatar-Profile-PNG-Clipart.png",
//   },
});
const User = mongoose.model("User", userSchema);
export default User;