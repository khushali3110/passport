require("dotenv").config();
require("./config/db")();          
require("./config/passport");      

const express = require("express");
const app = express();
const passport = require("passport");
const session = require("express-session");
const cors = require("cors");

/* ---------------- CORS ---------------- */
app.use(
  cors({
    origin: "http://localhost:5173", // frontend
    credentials: true,               // 🔴 REQUIRED
  })
);

/* ---------------- BODY PARSER ---------------- */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ---------------- SESSION ---------------- */
app.use(
  session({
    name: "passport-session",       // ✅ FIX
    secret: process.env.SECRET_KEY || "secret123",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 60 * 60 * 1000,        // 1 hour
    },
  })
);

/* ---------------- PASSPORT ---------------- */
app.use(passport.initialize());
app.use(passport.session());

/* ---------------- STATIC ---------------- */
app.use("/uploads", express.static("uploads"));

/* ---------------- ROUTES ---------------- */
const blogRoute = require("./routes/blog.route");
const authRoute = require("./routes/auth.route");

app.use("/api/blog", blogRoute);
app.use("/api/user", authRoute);

/* ---------------- SERVER ---------------- */
app.listen(3000, () =>
  console.log("✅ Server running at http://localhost:3000")
);
