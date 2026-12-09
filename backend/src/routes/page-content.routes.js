import { Router } from "express";
import {
  getPageContent,
  updatePageContent,
  uploadAboutImage,
  uploadPageImage,
} from "../controllers/page-content.controller.js";
import { authenticate, requireRole } from "../middleware/auth.middleware.js";

const publicRouter = Router();
publicRouter.get("/:page", getPageContent);

const adminRouter = Router();
adminRouter.use(authenticate, requireRole("admin"));
adminRouter.post("/about/image", uploadPageImage, uploadAboutImage);
adminRouter.put("/:page", updatePageContent);

export { adminRouter as adminPageContentRouter };
export default publicRouter;
