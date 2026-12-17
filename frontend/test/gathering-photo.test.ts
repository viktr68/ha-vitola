// The picture on a "with others" journal row (SPEC §4c). Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { gatheringPhotoId } from "../src/gathering-photo.ts";

const cigars: Record<string, string | undefined> = { a: "cigar-a", b: undefined };
const photoOf = (id: string) => cigars[id];
const smoke = (cigar_id: string | null, photo_ids: string[] = []) => ({ cigar_id, photo_ids });

test("the evening's own photo comes first", () => {
  assert.equal(gatheringPhotoId({ photo_ids: ["evening"] }, [smoke("a", ["smoke"])], photoOf), "evening");
});

test("then a photo from one of the household's smokes, even a later one", () => {
  assert.equal(gatheringPhotoId({ photo_ids: [] }, [smoke("b"), smoke("a", ["smoke"])], photoOf), "smoke");
});

test("then the photo of a cigar smoked that evening", () => {
  assert.equal(gatheringPhotoId({ photo_ids: [] }, [smoke("b"), smoke("a")], photoOf), "cigar-a");
});

test("nothing when there is no photo anywhere, so the row keeps the people icon", () => {
  assert.equal(gatheringPhotoId({ photo_ids: [] }, [smoke("b")], photoOf), undefined);
  assert.equal(gatheringPhotoId({ photo_ids: [] }, [], photoOf), undefined);
});

test("a blind smoke not yet revealed gives away no cigar photo", () => {
  assert.equal(gatheringPhotoId({ photo_ids: [] }, [{ cigar_id: null, photo_ids: [] }], photoOf), undefined);
});
