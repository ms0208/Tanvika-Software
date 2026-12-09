import { Router } from "express";
import {
  getContactInformation,
  updateContactInformation,
} from "../controllers/contact-info.controller.js";
import { authenticate, requireRole } from "../middleware/auth.middleware.js";

const publicRouter = Router();
publicRouter.get("/", getContactInformation);

const adminRouter = Router();
adminRouter.use(authenticate, requireRole("admin"));
adminRouter.put("/", updateContactInformation);

export { adminRouter as adminContactInfoRouter };
export default publicRouter;
