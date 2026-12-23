import { COURTSPACE } from "@/content/cases/courtspace";
import { ESTATEON } from "@/content/cases/estateon";
import { LUNAFLOW } from "@/content/cases/lunaflow";
import { SONO } from "@/content/cases/sono";
import { THE_COAT } from "@/content/cases/the-coat";
import type { CaseStudy } from "@/content/cases/types";

/** Every finished case. Large: import it only in server code. */
export const CASE_STUDIES: CaseStudy[] = [
  LUNAFLOW,
  COURTSPACE,
  ESTATEON,
  THE_COAT,
  SONO,
];
