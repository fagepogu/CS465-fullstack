const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const mongoose = require("mongoose");
const Users = require("../models/user");
const User = mongoose.model("users");

passport.use(
  new LocalStrategy(
    {
      usernameField: "email",
    },
    async (username, password, done) => {
      try {
        const user = await User.findOne({ email: username }).exec()
          ?? await User.findOne({ email: username.toLowerCase() }).exec();
        if (!user || !user.validPassword(password)) return done(null, false);
        return done(null, user);
      } catch (error) {
        return done(error);
      }
    }
  )
);