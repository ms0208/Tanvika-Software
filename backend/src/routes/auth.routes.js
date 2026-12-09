import { Router } from "express";
import rateLimit from "express-rate-limit";
import { currentUser, login, logout, registerInitialAdmin } from "../controllers/auth.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

const authRouter = Router();
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler(_request, response) {
    response.status(429).json({ error: "Too many login attempts. Try again later." });
  },
});

authRouter.post("/login", loginLimiter, login);
authRouter.post("/register-admin", loginLimiter, registerInitialAdmin);
authRouter.post("/logout", logout);
authRouter.get("/me", authenticate, currentUser);

export default authRouter;
