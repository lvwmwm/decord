// Module ID: 16240
// Function ID: 16241
// Dependencies: [16220, 16241]

// Module 16240
import _mod16220 from "module_16220" /* 16220 */;
import _mod16241 from "module_16241" /* 16241 */;

let tmp4;
let tmp = _mod16220.process && _mod16220.process.versions;
if (!tmp) {
  tmp = _mod16220.Deno && _mod16220.Deno.version;
  _mod16220.Deno && _mod16220.Deno.version;
}
let tmp3;
if (tmp && tmp.v8) {
  let num3;
  const parts = str.split(".");
  if (parts[0] <= 0) {
    num3 = +parts[0] + parts[1];
  } else {
    num3 = 1;
  }
  tmp3 = num3;
  tmp4 = parts;
}
let match1 = !tmp3 && _mod16241;
if (match1) {
  const str3 = _mod16241;
  const match = str3.match(/Edge\/(\d+)/);
  let tmp8 = !match;
  if (match) {
    tmp8 = match[1] >= 74;
  }
  match1 = tmp8;
  tmp4 = match;
}
if (match1) {
  const str4 = _mod16241;
  match1 = str4.match(/Chrome\/(\d+)/);
  tmp4 = match1;
}
if (match1) {
  tmp3 = +tmp4[1];
}

export default tmp3;
