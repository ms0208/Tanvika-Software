import { Router } from "express";
import {
  deleteEnquiry,
  getDashboardStats,
  getEnquiry,
  listEnquiries,
  updateEnquiry,
} from "../controllers/admin.controller.js";
import { authenticate, requireRole } from "../middleware/auth.middleware.js";

const adminRouter = Router();
adminRouter.use(authenticate, requireRole("admin"));
adminRouter.get("/dashboard/stats", getDashboardStats);
adminRouter.get("/enquiries", listEnquiries);
adminRouter.get("/enquiries/:id", getEnquiry);
adminRouter.put("/enquiries/:id", updateEnquiry);
adminRouter.delete("/enquiries/:id", deleteEnquiry);

export default adminRouter;
