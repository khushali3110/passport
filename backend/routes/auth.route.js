const router = require("express").Router();
const passport = require("passport");
const bcrypt = require("bcryptjs"); // 🔴 MUST
const User = require("../models/user.model");

/* SIGNUP */
router.post("/signUp", async (req, res) => {
  try {
    console.log("SIGNUP BODY:", req.body); // 🔍 DEBUG

    const { u_email, u_mobile, u_password } = req.body;

    if (!u_email || !u_mobile || !u_password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const userExist = await User.findOne({ u_email });
    if (userExist) {
      return res.json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(u_password, 10);

    await User.create({
      u_email,
      u_mobile,
      u_password: hashedPassword,
    });

    return res.json({
      success: true,
      message: "Signup successful",
    });
  } catch (error) {
    console.error("❌ SIGNUP ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Signup failed",
    });
  }
});

/* LOGIN */
router.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user) => {
    if (err) return next(err);

    if (!user) {
      return res.json({
        success: false,
        message: "Invalid credentials",
      });
    }

    req.login(user, () => {
      res.json({
        success: true,
        message: "Login successful",
      });
    });
  })(req, res, next);
});

/* CHECK AUTH */
router.get("/checkAuth", (req, res) => {
  res.json({ success: !!req.user });
});

/* LOGOUT */
router.get("/logout", (req, res) => {
  req.logout(() => {
    res.json({ success: true });
  });
});

module.exports = router;
