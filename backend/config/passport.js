const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcryptjs");
const User = require("../models/user.model");

passport.use(
  new LocalStrategy(
    {
      usernameField: "u_email",
      passwordField: "u_password",
    },
    async (u_email, u_password, done) => {
      try {
        const user = await User.findOne({ u_email });
        if (!user) return done(null, false);

        const match = await bcrypt.compare(
          u_password,
          user.u_password
        );
        if (!match) return done(null, false);

        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user._id);
});

passport.deserializeUser(async (id, done) => {
  const user = await User.findById(id);
  done(null, user);
});

module.exports = passport;
