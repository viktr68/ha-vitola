// Who can edit (SPEC §3a): what the panel lets a read-only viewer change. Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { canEditReview, isReadOnly } from "../src/access-rule.ts";

test("everyone can edit when the server says nothing (an older server) or not read-only", () => {
  for (const access of [undefined, { read_only: false, admin: false }]) {
    assert.equal(isReadOnly(access), false);
    assert.equal(canEditReview(access, "someone-else", "me"), true);
  }
});

test("a read-only viewer edits only their own reviews", () => {
  const access = { read_only: true, admin: false };
  assert.equal(isReadOnly(access), true);
  assert.equal(canEditReview(access, "me", "me"), true);
  assert.equal(canEditReview(access, "someone-else", "me"), false);
  assert.equal(canEditReview(access, null, "me"), false);
  assert.equal(canEditReview(access, null, undefined), false);
});
