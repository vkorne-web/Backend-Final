import passport from "passport";
import { ExtractJwt, Strategy as JWTStrategy } from "passport-jwt";
import UserService from "../services/user.service.js";
import { config } from "./config.js";

const userService = new UserService();

function cookieExtractor(req) {
  let token = null;
  if (req && req.cookies) token = req.cookies.token;
  return token;
}

function initPassport() {
  passport.use(
    "jwt",
    new JWTStrategy(
      {
        jwtFromRequest: ExtractJwt.fromExtractors([
          ExtractJwt.fromAuthHeaderAsBearerToken(),
          cookieExtractor,
        ]),
        secretOrKey: config.jwtSecret,
      },
      async (payload, done) => {
        try {
          const user = await userService.getUserById(payload.id);
          if (!user) return done(null, false);
          return done(null, user);
        } catch (error) {
          return done(error, false);
        }
      }
    )
  );

  return passport.initialize();
}

export default initPassport;
