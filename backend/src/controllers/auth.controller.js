import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { accessTokenLifetimeSeconds, passwordHashRounds } from "../config/security.js";
import Session from "../models/session.model.js";
import User from "../models/user.model.js";
import { httpError } from "../utils/http-error.js";
import { validateLogin, validateNewUser } from "../validators/auth.validators.js";

const dummyPasswordHash = "$2b$12$IoukY2j1Jm7TeE6h.kzFquO3D5VqB2Lq.N.f6wrYnF2FdC2.pQ66y";

function accessCookieOptions() {
  return {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: "strict",
    path: "/api",
  };
}

function publicUser(user) {
  return {
    id: user.id,
    email: user.email,
    role: user.role,
  };
}

export async function login(request, response) {
  const { email, password } = validateLogin(request.body);
  const user = await User.findOne({ email }).select("+passwordHash");
  const passwordMatches = await bcrypt.compare(password, user?.passwordHash ?? dummyPasswordHash);

  if (!user || !passwordMatches) {
    throw httpError(401, "Invalid email or password.");
  }

  const expiresAt = new Date(Date.now() + accessTokenLifetimeSeconds * 1000);
  const session = new Session({ user: user._id, expiresAt });
  const token = jwt.sign(
    { sid: session.id },
    env.jwtSecret,
    {
      algorithm: "HS256",
      subject: user.id,
      expiresIn: accessTokenLifetimeSeconds,
    },
  );

  await session.save();
  response.cookie("accessToken", token, {
    ...accessCookieOptions(),
    maxAge: accessTokenLifetimeSeconds * 1000,
  });

  response.status(200).json({ user: publicUser(user) });
}

export async function registerInitialAdmin(request, response) {
  const admin = validateNewUser({ ...request.body, role: "admin" });

  if (await User.exists({ role: "admin" })) {
    throw httpError(409, "An admin account already exists.");
  }

  const existingUser = await User.exists({ email: admin.email });
  if (existingUser) {
    throw httpError(409, "An account with this email already exists.");
  }

  const passwordHash = await bcrypt.hash(admin.password, passwordHashRounds);
  const user = await User.create({
    email: admin.email,
    passwordHash,
    role: "admin",
  });

  response.status(201).json({ user: publicUser(user) });
}

export async function logout(request, response, next) {
  const token = request.cookies?.accessToken;
  if (token) {
    try {
      const payload = jwt.verify(token, env.jwtSecret, { algorithms: ["HS256"] });
      if (typeof payload !== "string" && payload.sid && payload.sub) {
        await Session.updateOne(
          { _id: payload.sid, user: payload.sub, revokedAt: null },
          { $set: { revokedAt: new Date() } },
        );
      }
    } catch (error) {
      if (!(error instanceof jwt.JsonWebTokenError)) {
        return next(error);
      }
    }
  }

  response.clearCookie("accessToken", accessCookieOptions());
  return response.status(200).json({ message: "Logged out." });
}

export function currentUser(request, response) {
  const { sessionId: _sessionId, ...user } = request.authUser;
  response.status(200).json({ user });
}
