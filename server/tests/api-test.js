import { user as seedUser } from "../seed/seedData.js";
// ---------------------------------------------------------------------------
// api-test.js
// Runs every REST endpoint of the assignment against the RUNNING server and
// prints a pass / fail table. Start the server first (npm run dev), then:
//
//   npm run test:api
//
// The test creates its own temporary documents. Because it also tests the
// "DELETE all" endpoints, it ends by running the seed again, so the sample
// data is back in the database when it finishes.
// ---------------------------------------------------------------------------
import mongoose from "mongoose";
import config from "../../config/config.js";
import { seedCollections } from "../seed/seed.js";

const BASE_URL = process.env.BASE_URL || `http://localhost:${config.port}`;
const results = [];
let token = "";

// Sends a request and records whether the status code matches the expected one.
const call = async (label, method, path, { body, expected, auth = true } = {}) => {
  const headers = { "Content-Type": "application/json" };
  if (auth && token) headers.Authorization = `Bearer ${token}`;
  let status = 0;
  let data = {};
  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
    status = response.status;
    data = await response.json().catch(() => ({}));
  } catch (err) {
    data = { error: err.message };
  }
  const passed = status === expected;
  results.push({ Test: label, Request: `${method} ${path.replace(/[0-9a-f]{24}/g, ":id")}`, Expected: expected, Received: status, Result: passed ? "PASS" : "FAIL" });
  return data;
};

const owner = { firstname: "Test", lastname: "Student", email: "test.student@example.com" };
const samples = {
  contacts: { body: { ...owner }, update: { firstname: "Updated" }, key: "contact" },
  projects: { body: { ...owner, title: "Test project", completion: "2026-01-15", description: "Created by the API test" }, update: { title: "Test project (updated)" }, key: "project" },
  qualifications: { body: { ...owner, title: "Test qualification", completion: "2026-06-30", description: "Created by the API test" }, update: { title: "Test qualification (updated)" }, key: "qualification" },
};

try {
  console.log(`Testing the API at ${BASE_URL}\n`);

  // ----- Basic routes -----
  await call("Welcome message", "GET", "/", { expected: 200, auth: false });
  await call("Hello World", "GET", "/hello", { expected: 200, auth: false });

  // ----- Authentication -----
  const email = `api.test.${Date.now()}@example.com`;
  const signup = await call("Sign up (public)", "POST", "/api/users", { body: { name: "API Tester", email, password: "secret123" }, expected: 201, auth: false });
  await call("Sign up with a duplicate email is rejected", "POST", "/api/users", { body: { name: "API Tester", email, password: "secret123" }, expected: 400, auth: false });
  await call("Sign in with a wrong password is rejected", "POST", "/auth/signin", { body: { email, password: "wrong-password" }, expected: 401, auth: false });
  const signin = await call("Sign in", "POST", "/auth/signin", { body: { email, password: "secret123" }, expected: 200, auth: false });
  const userToken = signin.token || "";
  const admin = await call("Admin sign in", "POST", "/auth/signin", { body: { email: seedUser.email, password: config.seedUserPassword }, expected: 200, auth: false });
  token = userToken;
  await call("A normal user cannot create projects", "POST", "/api/projects", { body: samples.projects.body, expected: 403 });
  token = admin.token || "";
  await call("Protected route without a token is rejected", "GET", "/api/contacts", { expected: 401, auth: false });
  await call("Protected route with a token", "GET", "/api/contacts", { expected: 200 });

  // ----- Contacts, projects and qualifications -----
  for (const [resource, sample] of Object.entries(samples)) {
    const created = await call(`Create ${sample.key}`, "POST", `/api/${resource}`, { body: sample.body, expected: 201 });
    const id = created[sample.key]?._id;
    await call(`Create ${sample.key} with missing fields is rejected`, "POST", `/api/${resource}`, { body: {}, expected: 400 });
    await call(`Get all ${resource}`, "GET", `/api/${resource}`, { expected: 200 });
    await call(`Get ${sample.key} by id`, "GET", `/api/${resource}/${id}`, { expected: 200 });
    await call(`Update ${sample.key} by id`, "PUT", `/api/${resource}/${id}`, { body: sample.update, expected: 200 });
    await call(`Delete ${sample.key} by id`, "DELETE", `/api/${resource}/${id}`, { expected: 200 });
    await call(`Get deleted ${sample.key} returns not found`, "GET", `/api/${resource}/${id}`, { expected: 404 });
    await call(`Delete all ${resource}`, "DELETE", `/api/${resource}`, { expected: 200 });
  }

  // ----- Users -----
  const userId = signup.user?._id;
  token = userToken;
  await call("Get all users", "GET", "/api/users", { expected: 200 });
  await call("Get user by id", "GET", `/api/users/${userId}`, { expected: 200 });
  await call("Update user by id (own account)", "PUT", `/api/users/${userId}`, { body: { name: "API Tester (updated)" }, expected: 200 });
  const otherUser = await call("Create a second user", "POST", "/api/users", { body: { name: "Other User", email: `other.${Date.now()}@example.com`, password: "secret123" }, expected: 201, auth: false });
  await call("Update another user's account is forbidden", "PUT", `/api/users/${otherUser.user?._id}`, { body: { name: "Hacked" }, expected: 403 });
  await call("Delete another user's account is forbidden", "DELETE", `/api/users/${otherUser.user?._id}`, { expected: 403 });
  await call("Delete user by id (own account)", "DELETE", `/api/users/${userId}`, { expected: 200 });
  token = admin.token;
  await call("Delete all users", "DELETE", "/api/users", { expected: 200 });

  // ----- Sign out -----
  await call("Sign out", "GET", "/auth/signout", { expected: 200, auth: false });
} catch (err) {
  console.error(`Test run aborted: ${err.message}`);
  process.exitCode = 1;
}

console.table(results);
const failed = results.filter((row) => row.Result === "FAIL").length;
console.log(failed === 0 ? `All ${results.length} tests passed.` : `${failed} of ${results.length} tests FAILED.`);
if (failed > 0) process.exitCode = 1;

// Restore the sample data removed by the "DELETE all" tests.
try {
  await mongoose.connect(config.mongoUri, { dbName: config.dbName });
  const counts = await seedCollections();
  console.log("Sample data restored:", JSON.stringify(counts));
} catch (err) {
  console.error(`Could not restore the sample data (run "npm run seed"): ${err.message}`);
} finally {
  await mongoose.disconnect();
}
