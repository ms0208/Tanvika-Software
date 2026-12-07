import { Router } from "express";
import { createUser, listUsers } from "../controllers/users.controller.js";
import { authenticate, requireRole } from "../middleware/auth.middleware.js";

const usersRouter = Router();

usersRouter.use(authenticate, requireRole("admin"));
usersRouter.get("/", listUsers);
usersRouter.post("/", createUser);

export default usersRouter;
