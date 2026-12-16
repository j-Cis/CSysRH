// Buduje wszystkie bryły: hex, oct, tet, ocq.

import { buildHex } from './build-hex.mjs';
import { buildOct } from './build-oct.mjs';
import { buildTet } from './build-tet.mjs';
import { buildOcq } from './build-ocq.mjs';

export function buildAllPiecesFromMainTS() {
  buildHex();
  buildOct();
  buildTet();
  buildOcq();
}
