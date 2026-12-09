import { Router } from "express";
import authRouter from "./auth.routes.js";
import healthRouter from "./health.routes.js";
import usersRouter from "./users.routes.js";
import careersRouter from "./careers.routes.js";
import contactRouter from "./contact.routes.js";
import contentRouter, { adminContentRouter } from "./content.routes.js";
import pageContentRouter, { adminPageContentRouter } from "./page-content.routes.js";
import contactInfoRouter, { adminContactInfoRouter } from "./contact-info.routes.js";
import adminRouter from "./admin.routes.js";

const apiRouter = Router();

apiRouter.use("/health", healthRouter);
apiRouter.use("/auth", authRouter);
apiRouter.use("/users", usersRouter);
apiRouter.use("/careers", careersRouter);
apiRouter.use("/contact", contactRouter);
apiRouter.use("/content", pageContentRouter);
apiRouter.use("/contact-info", contactInfoRouter);
apiRouter.use(contentRouter);
apiRouter.use("/admin", adminRouter);
apiRouter.use("/admin/content", adminPageContentRouter);
apiRouter.use("/admin/contact-info", adminContactInfoRouter);
apiRouter.use("/admin", adminContentRouter);

export default apiRouter;
