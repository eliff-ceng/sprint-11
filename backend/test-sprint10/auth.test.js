import { test } from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { User } from "../src/models/user-model.js";
import { Event } from "../src/models/event-model.js";
import auth from "../src/middleware/auth.js";

process.env.JWT_SECRET = randomBytes(32).toString("hex");
const id = new mongoose.Types.ObjectId().toString();
function check(header) {
  const req = { headers: { authorization: header } };
  let status, next = false, response;
  const res = { status(n) { status=n; return this; }, json(v) { response=v; return this; } };
  auth(req, res, () => { next=true; });
  return { status, next, response, user:req.user };
}
test("hash matches; user JSON hides hash", async () => {
  const password = "local-test-password";
  const hash = await bcrypt.hash(password, 10);
  assert.notEqual(hash, password);
  assert.equal(await bcrypt.compare(password, hash), true);
  assert.equal(await bcrypt.compare("incorrect", hash), false);
  const u = new User({ name:" Test ", email:" TEST@EXAMPLE.TEST ", passwordHash:hash });
  assert.equal(u.email, "test@example.test");
  assert.equal(u.name, "Test");
  assert.equal(u.validateSync(), undefined);
  assert.equal(Object.hasOwn(u.toJSON(), "passwordHash"), false);
});
test("owner required and event date stays in API format", () => {
  const e = new Event({ title:"Test event", category:"Seminer", date:"20-12-2026" });
  assert.ok(e.validateSync().errors.owner);
  e.owner=id;
  assert.equal(e.validateSync(), undefined);
  assert.equal(e.toJSON().date, "20-12-2026");
});
test("valid JWT accepted; missing, malformed, unprefixed, wrong-secret and expired JWT rejected", () => {
  const sign = (secret, expiresIn) => jwt.sign({sub:id}, secret, {expiresIn});
  const valid=sign(process.env.JWT_SECRET,"1h");
  assert.deepEqual(check(`Bearer ${valid}`).user,{id});
  assert.equal(check(`Bearer ${valid}`).next,true);
  for(const header of [undefined,valid,"Bearer garbage",`Bearer ${sign(randomBytes(32).toString("hex"),"1h")}`,`Bearer ${sign(process.env.JWT_SECRET,-1)}`]) {
    const r=check(header); assert.equal(r.status,401);assert.equal(r.next,false);assert.ok(r.response.error.message);
  }
});
