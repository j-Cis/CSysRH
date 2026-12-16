// Buduje wszystkie bryły: hex, oct, tet, res.

import { buildHex } from './build-hex.mjs';
import { buildOct } from './build-oct.mjs';
import { buildTet } from './build-tet.mjs';
import { buildRes } from './build-res.mjs';

export function buildAllPiecesFromMainTS() {
  buildHex();
  buildOct();
  buildTet();
  buildRes();
}
