// The panel's texts: every English area and backend text. Other languages are fetched. Import first.

import * as backend from "./backend/en.ts";
import { en } from "./en/index.ts";
import { loadWith } from "./index.ts";
import { filesOf, Loader } from "./load.ts";
import { register } from "./store.ts";

const { exceptions, ...strings } = backend;
register("en", { areas: en, exceptions, strings });
loadWith(new Loader(filesOf("panel")));
