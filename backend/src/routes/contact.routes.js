import { Router } from "express";
import rateLimit from "express-rate-limit";
import { createContactInquiry, listContactInquiries } from "../controllers/contact.controller.js";
import { authenticate, requireRole } from "../middleware/auth.middleware.js";

const contactRouter = Router();
const submissionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler(_request, response) {
    response.status(429).json({ error: "Too many enquiries. Please try again later." });
  },
});

contactRouter.post("/", submissionLimiter, createContactInquiry);
contactRouter.get("/", authenticate, requireRole("admin"), listContactInquiries);

export default contactRouter;
