// UK English: only the texts that differ from English (SPEC §6c). An area with none has no file; every
// other text falls back to English key by key.

import reviewForm from "./reviewForm.ts";
import journal from "./journal.ts";
import gathering from "./gathering.ts";
import scale from "./scale.ts";
import settings from "./settings.ts";
import csvImport from "./csvImport.ts";
import labels from "./labels.ts";
import stats from "./stats.ts";
import print from "./print.ts";
import year from "./year.ts";
import palate from "./palate.ts";
import like from "./like.ts";

export const enGB = { reviewForm, journal, gathering, scale, settings, csvImport, labels, stats, print, year, palate, like };
