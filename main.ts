import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

function main(): void {
  const file: string = readdirSync('/input')[0];
  const buf: Buffer = readFileSync('/input/' + file);
  const len: number = buf.length;

  let count = 0;
  let sum = 0;
  let min = 1000000001;
  let max = -1000000001;

  let i = 0;
  while (i < len) {
    let b = buf[i];
    if (b <= 32) {
      i++;
      continue;
    }
    let neg = false;
    if (b === 45) {
      neg = true;
      b = buf[++i];
    }
    let val = b - 48;
    while (++i < len) {
      b = buf[i];
      if (b <= 32) break;
      val = val * 10 + (b - 48);
    }
    if (neg) val = -val;
    count++;
    sum += val;
    if (val < min) min = val;
    if (val > max) max = val;
    i++;
  }

  writeFileSync(
    '/output/' + file.slice(0, -3) + '.out',
    `${count}\n${sum}\n${min}\n${max}\n`
  );
}

main();
