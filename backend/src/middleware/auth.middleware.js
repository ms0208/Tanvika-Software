import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import Session from "../models/session.model.js";
import User from "../models/user.model.js";
import { httpError } from "../utils/http-error.js";

export async function authenticate(request, _response, next) {
  const token = request.cookies?.accessToken;
  if (!token) {
    return next(httpError(401, "Authentication required."));
  }

  let payload;
  try {
    payload = jwt.verify(token, env.jwtSecret, { algorithms: ["HS256"] });
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return next(httpError(401, "Invalid or expired session."));
    }

    return next(error);
  }

  if (typeof payload === "string" || !payload.sub || !payload.sid) {
    return next(httpError(401, "Invalid or expired session."));
  }

  const session = await Session.findOne({
    _id: payload.sid,
    user: payload.sub,
    revokedAt: null,
    expiresAt: { $gt: new Date() },
  });

  if (!session) {
    return next(httpError(401, "Invalid or expired session."));
  }

  const user = await User.findById(payload.sub).select("email role");
  if (!user) {
    return next(httpError(401, "Invalid or expired session."));
  }

  request.authUser = {
    id: user.id,
    email: user.email,
    role: user.role,
    sessionId: session.id,
  };

  return next();
}

export async function optionalAuthenticate(request, _response, next) {
  if (!request.cookies?.accessToken) {
    return next();
  }

  return authenticate(request, _response, (error) => {
    if (error) {
      return next();
    }
    return next();
  });
}

export function requireRole(...roles) {
  return (request, _response, next) => {
    if (!request.authUser) {
      return next(httpError(401, "Authentication required."));
    }

    if (!roles.includes(request.authUser.role)) {
      return next(httpError(403, "You do not have permission to access this resource."));
    }

    return next();
  };
}
