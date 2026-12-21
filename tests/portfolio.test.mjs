import test from "node:test";
import assert from "node:assert/strict";
import { stat } from "node:fs/promises";
import { projects } from "../data/projects.ts";
import { sendInquiry } from "../app/contact.ts";

test("every featured project has its own cover, slug and repository", async () => {
  assert.ok(projects.length);
  for (const field of ["slug", "image", "github"]) {
    const values = projects.map(project => project[field]?.toLowerCase());
    assert.equal(new Set(values).size, projects.length, field);
  }
  for (const project of projects) {
    assert.match(project.github, /^https:\/\/github\.com\/thexcomrade\/[\w.-]+$/);
    assert.match(project.image, /^\/projects\/covers\/[\w.-]+$/);
    const file = await stat(new URL("../public" + project.image, import.meta.url));
    assert.ok(file.isFile() && file.size > 0, project.slug);
  }
  assert.equal(projects.find(p => p.slug === "trip-geni")?.github,
    "https://github.com/thexcomrade/tripgeni");
});

test("contact validation and provider failures never claim success", async t => {
  const key = process.env.NEXT_WEB3FORMS_KEY;
  t.after(() => {
    if (key === undefined) delete process.env.NEXT_WEB3FORMS_KEY;
    else process.env.NEXT_WEB3FORMS_KEY = key;
  });
  const post = t.mock.method(globalThis, "fetch", async () => Response.json({success: false}));
  const form = new FormData();
  assert.equal(await sendInquiry(form), "invalid");
  form.set("name", "Test");
  form.set("email", "visitor@example.org");
  form.set("message", "Test inquiry");
  delete process.env.NEXT_WEB3FORMS_KEY;
  assert.equal(await sendInquiry(form), "unconfigured");
  process.env.NEXT_WEB3FORMS_KEY = "mock";
  form.set("botcheck", "true");
  assert.equal(await sendInquiry(form), "invalid");
  form.delete("botcheck");
  assert.equal(post.mock.callCount(), 0);
  assert.equal(await sendInquiry(form), "unconfirmed");
  post.mock.mockImplementation(async () => { throw new Error("offline"); });
  assert.equal(await sendInquiry(form), "unconfirmed");
  post.mock.mockImplementation(async () => Response.json({success: true}));
  assert.equal(await sendInquiry(form), "accepted");
});
