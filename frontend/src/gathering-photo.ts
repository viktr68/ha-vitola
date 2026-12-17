// The picture on a journal row for smoking with others (SPEC §4c).
import type { Review } from "./api";
import type { Gathering } from "./gathering-api";

/**
 * The evening's own first photo, else the first photo from one of the household's smokes,
 * else the photo of a cigar smoked that evening. Undefined when there is none.
 */
export function gatheringPhotoId(
  g: Pick<Gathering, "photo_ids">,
  smokes: Pick<Review, "photo_ids" | "cigar_id">[],
  cigarPhoto: (cigarId: string) => string | undefined,
): string | undefined {
  return (
    g.photo_ids[0] ??
    smokes.find((r) => r.photo_ids.length)?.photo_ids[0] ??
    smokes.map((r) => (r.cigar_id ? cigarPhoto(r.cigar_id) : undefined)).find(Boolean)
  );
}
