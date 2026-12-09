import assert from "node:assert/strict";
import { before, after, test } from "node:test";
import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import app from "../src/app.js";
import { User } from "../src/models/user-model.js";

process.env.JWT_SECRET = randomBytes(32).toString("hex");
process.env.JWT_EXPIRES_IN = "1h";
let server, baseUrl;
before(async () => {
  server = app.listen(0, "127.0.0.1");
  await new Promise((resolve, reject) => { server.once("listening", resolve); server.once("error", reject); });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});
after(async () => { if (server) await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve())); });
async function request(path, body, token) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(baseUrl + path, { method: body === undefined ? "GET" : "POST", headers, ...(body === undefined ? {} : {body:JSON.stringify(body)}) });
  return { status:res.status, data:await res.json() };
}

test("Kayıt, bcrypt hash, benzersiz email, login ve /auth/me sözleşmesi", async t => {
  let saved;
  const password = "test-only-password";
  t.mock.method(User,"findOne",async ({email}) => saved?.email === email ? saved : null);
  t.mock.method(User,"create",async data => { saved = new User(data); return saved; });
  t.mock.method(User,"findById",async id => saved?._id.toString() === id ? saved : null);
  assert.equal((await request("/auth/register",{name:"Test"})).status,400);
  assert.equal((await request("/auth/register",{name:"Test",email:"test@example.test",password:"123"})).status,400);
  const registered = await request("/auth/register",{name:" Test ",email:" TEST@EXAMPLE.TEST ",password});
  assert.equal(registered.status,201);
  assert.deepEqual(Object.keys(registered.data).sort(),["_id","email","name"]);
  assert.equal(registered.data.email,"test@example.test");
  assert.notEqual(saved.passwordHash,password);
  assert.equal(await bcrypt.compare(password,saved.passwordHash),true);
  assert.equal((await request("/auth/register",{name:"Test",email:"test@example.test",password})).status,409);
  const login = await request("/auth/login",{email:"test@example.test",password});
  assert.equal(login.status,200);
  assert.deepEqual(Object.keys(login.data).sort(),["token","user"]);
  assert.deepEqual(login.data.user,registered.data);
  assert.equal(jwt.verify(login.data.token,process.env.JWT_SECRET).sub,registered.data._id);
  const wrong = await request("/auth/login",{email:"test@example.test",password:"wrong"});
  const unknown = await request("/auth/login",{email:"unknown@example.test",password:"wrong"});
  assert.equal(wrong.status,401); assert.equal(unknown.status,401); assert.deepEqual(wrong.data,unknown.data);
  assert.equal((await request("/auth/me")).status,401);
  const me = await request("/auth/me",undefined,login.data.token);
  assert.equal(me.status,200); assert.deepEqual(me.data,registered.data);
});
