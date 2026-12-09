import { Router } from "express";
import Industry from "../models/industry.model.js";
import Portfolio from "../models/portfolio.model.js";
import Service from "../models/service.model.js";
import Testimonial from "../models/testimonial.model.js";
import { createContentController } from "../controllers/content.controller.js";
import { authenticate, optionalAuthenticate, requireRole } from "../middleware/auth.middleware.js";

function createResourceRouters(Model, kind) {
  const controller = createContentController(Model, kind);
  const publicRouter = Router();
  publicRouter.get("/", optionalAuthenticate, controller.list);
  publicRouter.get("/:slug", optionalAuthenticate, controller.get);

  const adminRouter = Router();
  adminRouter.use(authenticate, requireRole("admin"));
  adminRouter.get("/", controller.list);
  adminRouter.get("/:slug", controller.get);
  adminRouter.post("/", controller.create);
  adminRouter.put("/:id", controller.update);
  adminRouter.delete("/:id", controller.remove);

  return { publicRouter, adminRouter };
}

const resources = [
  ["/services", Service, "services"],
  ["/industries", Industry, "industries"],
  ["/portfolio", Portfolio, "portfolio"],
  ["/testimonials", Testimonial, "testimonials"],
];

const publicContentRouter = Router();
const adminContentRouter = Router();

for (const [path, Model, kind] of resources) {
  const { publicRouter, adminRouter } = createResourceRouters(Model, kind);
  publicContentRouter.use(path, publicRouter);
  adminContentRouter.use(path, adminRouter);
}

export { adminContentRouter };
export default publicContentRouter;
