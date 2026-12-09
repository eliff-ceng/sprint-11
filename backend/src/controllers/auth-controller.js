import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/user-model.js";

const fail = (res, status, message) => res.status(status).json({ error: { message } });
const invalidLogin = res => fail(res, 401, "Invalid email or password");
const normalizeEmail = email => email.trim().toLowerCase();

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body ?? {};
    if (typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || !email.trim() ||
        typeof password !== "string" || !password) {
      return fail(res, 400, "Name, email and password are required");
    }
    if (password.length < 6 || Buffer.byteLength(password, "utf8") > 72) {
      return fail(res, 400, "Password must be at least 6 characters and at most 72 bytes");
    }
    const normalized = normalizeEmail(email);
    if (await User.findOne({ email: normalized })) {
      return fail(res, 409, "Email already exists");
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name: name.trim(), email: normalized, passwordHash });
    return res.status(201).json(user);
  } catch (error) {
    if (error.code === 11000) return fail(res, 409, "Email already exists");
    if (error.name === "ValidationError") return fail(res, 400, error.message);
    return next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body ?? {};
    if (typeof email !== "string" || !email.trim() || typeof password !== "string" ||
        !password || Buffer.byteLength(password, "utf8") > 72) return invalidLogin(res);
    const user = await User.findOne({ email: normalizeEmail(email) });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) return invalidLogin(res);
    const token = jwt.sign({ sub: user._id.toString() }, process.env.JWT_SECRET, {
      algorithm: "HS256", expiresIn: process.env.JWT_EXPIRES_IN,
    });
    return res.status(200).json({ token, user });
  } catch (error) { return next(error); }
}

export async function me(req, res, next) {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return fail(res, 401, "Unauthorized");
    return res.status(200).json(user);
  } catch (error) { return next(error); }
}
