const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    u_email: {
      type: String,
      required: true,
      unique: true,
    },
    u_mobile: {
      type: String,
      required: true,
    },
    u_password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
