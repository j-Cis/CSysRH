// Osie przez środek ośmiościanu i środki innych brył: tet 4, ocq 6.

import { allPieces } from '../state.mjs';
import { isFirstOfPair } from './face-axes.mjs';

/** Osie jednego rodzaju brył. Każda oś: punkt, przez który przechodzi, i środek jego bryły. */
export function findCenterAxes(group) {
  return allPieces
    .filter((p) => p.group === group && isFirstOfPair(p.unitCenter))
    .map((p) => ({ point: p.unitCenter, unitCenter: p.unitCenter }));
}
