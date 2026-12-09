import { Router } from "express";
import {
  createCareer,
  deleteCareer,
  listCareers,
  updateCareer,
} from "../controllers/careers.controller.js";
import { authenticate, optionalAuthenticate, requireRole } from "../middleware/auth.middleware.js";

const careersRouter = Router();

careersRouter.get("/", optionalAuthenticate, listCareers);
careersRouter.post("/", authenticate, requireRole("admin"), createCareer);
careersRouter.put("/:id", authenticate, requireRole("admin"), updateCareer);
careersRouter.delete("/:id", authenticate, requireRole("admin"), deleteCareer);

export default careersRouter;
