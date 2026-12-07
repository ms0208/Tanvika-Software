import bcrypt from "bcryptjs";
import { passwordHashRounds } from "../config/security.js";
import User from "../models/user.model.js";
import { validateNewUser } from "../validators/auth.validators.js";

function publicUser(user) {
  return {
    id: user.id,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
}

export async function listUsers(_request, response) {
  const users = await User.find()
    .select("email role createdAt")
    .sort({ createdAt: -1 });

  response.status(200).json({ users: users.map(publicUser) });
}

export async function createUser(request, response) {
  const { email, password, role } = validateNewUser(request.body);
  const passwordHash = await bcrypt.hash(password, passwordHashRounds);
  const user = await User.create({ email, passwordHash, role });

  response.status(201).json({ user: publicUser(user) });
}
