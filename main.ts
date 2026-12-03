// Fast integer scanner for "Eight Million Integers, Least CPU Wins".
// Reads the whitespace-separated integers from the single file in /input
// and writes count, sum, minimum and maximum to /output.
// Parses raw bytes in one pass (no split, no regex, no per-number strings),
// so even the largest input (about one million integers) runs in a fraction
// of the time cap. The sum is exact: at most 8e6 * 1e9 = 8e15 < 2^53,
// so a JavaScript number holds it without rounding.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inputFile = readdirSync('/input')[0];
const data = readFileSync('/input/' + inputFile);
const n = data.length;

// Every integer in the file is counted, including a leading line that
// looks like a count (the examples confirm this: the first number is
// part of the sum, min and max, not a header to skip).
const BOUND = 1000000000; // |integer| <= 1e9, so sentinels just outside it work.
let count = 0;
let sum = 0;
let min = BOUND + 1;
let max = -BOUND - 1;

let pos = 0;
while (pos < n) {
  // Skip whitespace: space, tab, LF, CR (all have byte values <= 32).
  let byte = data[pos];
  if (byte <= 32) {
    pos++;
    continue;
  }
  // Optional minus sign.
  let negative = false;
  if (byte === 45) {
    negative = true;
    byte = data[++pos];
  }
  // Accumulate the digits of this integer.
  let value = byte - 48;
  while (++pos < n) {
    byte = data[pos];
    if (byte <= 32) break;
    value = value * 10 + (byte - 48);
  }
  if (negative) value = -value;
  count++;
  sum += value;
  if (value < min) min = value;
  if (value > max) max = value;
  pos++;
}

writeFileSync(
  '/output/' + inputFile.slice(0, -3) + '.out',
  count + '\n' + sum + '\n' + min + '\n' + max + '\n'
);
