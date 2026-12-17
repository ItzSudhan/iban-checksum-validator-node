'use strict';
// Bulk IBAN check: one pass over the input bytes. Per line, skip spaces,
// take two ASCII letters (either case) as the country code and two digits as
// the check digits, then fold the rest into a running remainder mod 97,
// reduced only when it passes 10^7. The moved head (country code and check
// digits) is added last: rem * 10^6 + head, and 10^6 = 27 (mod 97).
const fs = require('fs');
const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
let name = '';
for (const f of fs.readdirSync(inDir)) if (f.endsWith('.in')) name = f;
let buf = fs.readFileSync(inDir + '/' + name);
if (buf.length && buf[buf.length - 1] !== 10) buf = Buffer.concat([buf, Buffer.from('\n')]);
// one answer of at most 11 bytes per line, and every line has at least 1 byte
const out = Buffer.allocUnsafe(buf.length * 11 + 11);
fs.writeFileSync(outDir + '/' + name.slice(0, -3) + '.out', out.subarray(0, run(buf, out)));
process.reallyExit(0);

function run(buf, out) {
  const n = buf.length;
  let i = 0, o = 0;
  while (i < n) {
    let c = buf[i];
    while (c === 32) c = buf[++i];
    let u = (c | 32) - 97;
    let ok = false;
    if (u >>> 0 > 25) { out[o] = 88; out[o + 1] = 88; }
    else {
      const c1 = u + 10;
      out[o] = u + 65;
      c = buf[++i];
      while (c === 32) c = buf[++i];
      u = (c | 32) - 97;
      if (u >>> 0 > 25) { out[o] = 88; out[o + 1] = 88; }
      else {
        const c2 = u + 10;
        out[o + 1] = u + 65;
        c = buf[++i];
        while (c === 32) c = buf[++i];
        const d1 = c - 48;
        if (d1 >>> 0 < 10) {
          c = buf[++i];
          while (c === 32) c = buf[++i];
          const d2 = c - 48;
          if (d2 >>> 0 < 10) {
            // Digits are tested first (most common), and spaces are counted
            // instead of counting every character: the length is the bytes
            // walked less the spaces.
            const start = i;
            let rem = 0, spaces = 0;
            for (;;) {
              c = buf[++i];
              const d = c - 48;
              if (d >>> 0 < 10) rem = rem * 10 + d;
              else if (c === 32) { spaces++; continue; }
              else {
                const l = (c | 32) - 97;
                if (l >>> 0 < 26) rem = rem * 100 + l + 10;
                else break;
              }
              if (rem >= 10000000) rem %= 97;
            }
            const len = i - start - spaces + 3;
            if (c === 10 && len >= 15 && len <= 34) ok = ((rem % 97) * 27 + c1 * 10000 + c2 * 100 + d1 * 10 + d2) % 97 === 1;
          }
        }
      }
    }
    if (ok) {
      out[o + 2] = 32; out[o + 3] = 86; out[o + 4] = 65; out[o + 5] = 76; out[o + 6] = 73; out[o + 7] = 68; out[o + 8] = 10;
      o += 9;
    } else {
      out[o + 2] = 32; out[o + 3] = 73; out[o + 4] = 78; out[o + 5] = 86; out[o + 6] = 65;
      out[o + 7] = 76; out[o + 8] = 73; out[o + 9] = 68; out[o + 10] = 10;
      o += 11;
    }
    // a line given up early: walk to its line feed (lines are short, so this
    // beats a native indexOf call)
    while (c !== 10) c = buf[++i];
    i++;
  }
  return o;
}
