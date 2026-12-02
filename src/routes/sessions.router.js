import { Router } from "express";
import passport from "passport";
import SessionController from "../controllers/session.controller.js";

const router = Router();

router.post("/register", SessionController.register);
router.post("/login", SessionController.login);
router.get(
  "/current",
  passport.authenticate("jwt", { session: false }),
  SessionController.current
);

export default router;
