import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

dotenv.config({ path: fileURLToPath(new URL("../../.env", import.meta.url)) });

const port = Number(process.env.PORT ?? 5000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535.");
}

export const env = {
  port,
  mongodbUri: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET,
  clientOrigin: process.env.CLIENT_ORIGIN ?? "http://localhost:3000",
  adminClientOrigin: process.env.ADMIN_CLIENT_ORIGIN ?? "http://localhost:3001",
  isProduction: process.env.NODE_ENV === "production",
};

if (!env.jwtSecret || Buffer.byteLength(env.jwtSecret) < 32) {
  throw new Error("JWT_SECRET must be set to a secret of at least 32 bytes.");
}
