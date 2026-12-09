import jwt from "jsonwebtoken";
import mongoose from "mongoose";

export default function auth(req, res, next) {
  const unauthorized = () => res.status(401).json({ error: { message: "Unauthorized" } });
  const header = req.headers.authorization;
  if (typeof header !== "string" || !header.startsWith("Bearer ")) return unauthorized();
  const token = header.slice(7);
  if (!token || /\s/.test(token)) return unauthorized();
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
    if (typeof payload !== "object" || typeof payload.sub !== "string" ||
        !mongoose.isValidObjectId(payload.sub) || typeof payload.exp !== "number") return unauthorized();
    req.user = { id: payload.sub };
  } catch { return unauthorized(); }
  return next();
}
