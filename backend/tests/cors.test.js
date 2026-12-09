import assert from "node:assert/strict";
import { test } from "node:test";
import app from "../src/app.js";

test("CORS yalnızca tanımlı frontend origin'ine izin verir", async () => {
  const previous = process.env.CORS_ORIGIN;
  process.env.CORS_ORIGIN = "http://localhost:5173";
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve, reject) => { server.once("listening", resolve); server.once("error", reject); });
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const allowed = await fetch(`${base}/health`, { headers: { Origin: process.env.CORS_ORIGIN } });
    assert.equal(allowed.headers.get("access-control-allow-origin"), process.env.CORS_ORIGIN);
    const blocked = await fetch(`${base}/health`, { headers: { Origin: "https://example.test" } });
    assert.equal(blocked.headers.get("access-control-allow-origin"), null);
    const preflight = await fetch(`${base}/events`, { method: "OPTIONS", headers: { Origin: process.env.CORS_ORIGIN, "Access-Control-Request-Method": "POST", "Access-Control-Request-Headers": "authorization,content-type" } });
    assert.equal(preflight.status, 204);
    assert.equal(preflight.headers.get("access-control-allow-origin"), process.env.CORS_ORIGIN);
    assert.match(preflight.headers.get("access-control-allow-headers"), /authorization/i);
  } finally {
    if (previous === undefined) delete process.env.CORS_ORIGIN; else process.env.CORS_ORIGIN = previous;
    await new Promise((resolve, reject) => server.close(err => err ? reject(err) : resolve()));
  }
});
