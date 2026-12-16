// Dane wszystkich brył razem, z programu main.ts.
// Współczynniki liczbowe są zapisane w jednostkach λ (np. "-λ/2" -> -0.5, "-3λ/8" -> -0.375),
// dzięki czemu skalowanie przez dowolne λ jest dokładne co do bita.

import { hex } from './hex.mjs';
import { oct } from './oct.mjs';
import { tet } from './tet.mjs';
import { ocq } from './ocq.mjs';

export const SYMBOLIC_DATA = { hex, oct, tet, ocq };
