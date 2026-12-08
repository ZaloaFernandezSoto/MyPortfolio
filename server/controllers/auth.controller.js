// ---------------------------------------------------------------------------
// auth.controller.js
// JWT authentication: sign in, sign out and the middleware that protects routes.
//
//   * signin  -> checks the credentials and returns a signed JWT (also set as the "t" cookie)
//   * signout -> clears the "t" cookie
//   * requireSignin -> middleware: rejects the request (401) unless a valid JWT is sent,
//                      either as "Authorization: Bearer <token>" or in the "t" cookie
//   * hasAuthorization -> middleware: a user can only modify/delete their own account (403)
// ---------------------------------------------------------------------------
import jwt from "jsonwebtoken";
import { expressjwt } from "express-jwt";
import User from "../models/user.model.js";
import config from "../../config/config.js";

// POST /auth/signin
const signin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const user = await User.findOne({ email: String(email).trim().toLowerCase() });
    // The same message is used for both failures so the API does not reveal which emails exist.
    if (!user || !user.authenticate(password)) {
      return res.status(401).json({ error: "Email and password don't match." });
    }

    const token = jwt.sign({ _id: user._id }, config.jwtSecret, { expiresIn: config.jwtExpiresIn });

    // httpOnly keeps the cookie away from JavaScript running in the browser.
    res.cookie("t", token, { httpOnly: true, sameSite: "lax", secure: config.env === "production" });

    return res.json({
      message: "Signed in successfully.",
      token,
      user: { _id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    return res.status(500).json({ error: "Could not sign in" });
  }
};

// GET /auth/signout
const signout = (req, res) => {
  res.clearCookie("t");
  return res.json({ message: "Signed out successfully." });
};

// Middleware: verifies the JWT and stores its payload in "req.auth".
const requireSignin = expressjwt({
  secret: config.jwtSecret,
  algorithms: ["HS256"],
  requestProperty: "auth",
  getToken: (req) => {
    const header = req.headers.authorization;
    if (header && header.startsWith("Bearer ")) return header.slice(7);
    return req.cookies?.t;
  },
});

// Middleware: the authenticated user must be the owner of the profile being changed.
const hasAuthorization = async (req, res, next) => {
  const requester = await User.findById(req.auth?._id);
  const authorized = requester?.role === "admin" || req.profile && req.auth && String(req.profile._id) === String(req.auth._id);
  if (!authorized) {
    return res.status(403).json({ error: "User is not authorized" });
  }
  return next();
};

// Middleware: only administrators may continue. The role is read from the database.
const isAdmin = async (req, res, next) => {
  const requester = await User.findById(req.auth?._id);
  if (requester?.role !== "admin") return res.status(403).json({ error: "Admin role required" });
  return next();
};

export default { isAdmin, signin, signout, requireSignin, hasAuthorization };
