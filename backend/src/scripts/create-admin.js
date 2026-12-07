import bcrypt from "bcryptjs";
import { createInterface } from "node:readline";
import { stdin, stdout } from "node:process";
import mongoose from "mongoose";
import { connectDatabase } from "../config/database.js";
import { passwordHashRounds } from "../config/security.js";
import User from "../models/user.model.js";
import { validateNewUser } from "../validators/auth.validators.js";

function promptPassword() {
  if (!stdin.isTTY || typeof stdin.setRawMode !== "function") {
    throw new Error("Run this command in an interactive terminal to enter the admin password securely.");
  }

  return new Promise((resolve, reject) => {
    let password = "";
    stdout.write("Admin password (input hidden): ");

    const cleanup = () => {
      stdin.setRawMode(false);
      stdin.pause();
      stdin.removeListener("data", onData);
      stdout.write("\n");
    };

    const onData = (chunk) => {
      for (const character of chunk) {
        if (character === "\u0003") {
          cleanup();
          reject(new Error("Admin setup cancelled."));
          return;
        }
        if (character === "\r" || character === "\n") {
          cleanup();
          resolve(password);
          return;
        }
        if (character === "\u007f" || character === "\b") {
          password = password.slice(0, -1);
        } else if (character >= " ") {
          password += character;
        }
      }
    };

    stdin.setRawMode(true);
    stdin.setEncoding("utf8");
    stdin.resume();
    stdin.on("data", onData);
  });
}

async function main() {
  const readline = createInterface({ input: stdin, output: stdout });
  let email;
  try {
    email = await readline.question("Admin email: ");
  } finally {
    readline.close();
  }

  const password = await promptPassword();
  const admin = validateNewUser({ email, password, role: "admin" });

  await connectDatabase();

  if (await User.exists({ role: "admin" })) {
    throw new Error("An admin account already exists. Ask an existing admin to create additional accounts.");
  }

  const passwordHash = await bcrypt.hash(admin.password, passwordHashRounds);
  const user = await User.create({
    email: admin.email,
    passwordHash,
    role: "admin",
  });

  console.log(`Created initial admin account for ${user.email}.`);
}

try {
  await main();
} catch (error) {
  console.error("Could not create admin account:", error.message);
  process.exitCode = 1;
} finally {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}
