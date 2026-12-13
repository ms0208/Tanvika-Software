import cors from "cors";
import cookieParser from "cookie-parser";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env.js";
import { errorHandler } from "./middleware/error.middleware.js";
import { notFoundHandler } from "./middleware/not-found.middleware.js";
import apiRouter from "./routes/index.js";
import { uploadDirectory } from "./utils/upload-storage.js";

const app = express();

app.use(helmet());
const allowedOrigins = [env.clientOrigin, env.adminClientOrigin].filter(Boolean);
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Origin not allowed by CORS."));
    },
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json({ limit: "1mb" }));
app.use(
  "/uploads",
  (_request, response, next) => {
    response.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
    next();
  },
  express.static(uploadDirectory, {
    dotfiles: "deny",
    index: false,
    immutable: true,
    maxAge: "1d",
  }),
);
app.use(
  "/api",
  (_request, response, next) => {
    response.setHeader("Content-Type", "application/json; charset=utf-8");
    next();
  },
  apiRouter,
);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
