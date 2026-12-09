// Opening library.
// The openings live in ./openings/*.js. Each line's `pgn` is a space-separated list of SAN moves
// from the initial position; text in {braces} is a comment shown after the move right before it.
// `goal` explains the plan of the line. `side` is the side YOU play ('w' or 'b').
// Categories: e4 (1.e4 openings), d4 (1.d4 openings), flank, traps.
// IMPORTANT: add new lines at the END of an opening's `lines` array (progress is stored by line position).
import WHITE from './openings/white.js';
import BLACK_E5 from './openings/black_e5.js';
import BLACK_E4_TRAPS from './openings/black_e4_traps.js';
import BLACK_D4 from './openings/black_d4.js';
import TRAPS_MORE from './openings/traps_more.js';

const isTrap = o => o.category === 'traps';
export const OPENINGS = [
  ...WHITE,
  ...BLACK_E5,
  ...BLACK_E4_TRAPS.filter(o => !isTrap(o)),
  ...BLACK_D4,
  ...BLACK_E4_TRAPS.filter(isTrap),
  ...TRAPS_MORE,
];

export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'e4', label: '1.e4' },
  { id: 'd4', label: '1.d4' },
  { id: 'flank', label: 'Flank' },
  { id: 'traps', label: 'Traps' },
];
