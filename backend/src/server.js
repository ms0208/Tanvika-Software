import app from "./app.js";
import { connectDatabase } from "./config/database.js";
import { env } from "./config/env.js";

try {
  await connectDatabase();

  app.listen(env.port, () => {
    console.log(`Tanvika backend listening on port ${env.port}.`);
  });
} catch (error) {
  console.error("Failed to start the backend:", error);
  process.exitCode = 1;
}
