// Module ID: 16744
// Function ID: 16745
// Dependencies: [16724, 16745]

// Module 16744
import _mod16724 from "module_16724" /* 16724 */;
import _mod16745 from "module_16745" /* 16745 */;

let tmp4;
let tmp = _mod16724.process && _mod16724.process.versions;
if (!tmp) {
  tmp = _mod16724.Deno && _mod16724.Deno.version;
  _mod16724.Deno && _mod16724.Deno.version;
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
let match1 = !tmp3 && _mod16745;
if (match1) {
  const str3 = _mod16745;
  const match = str3.match(/Edge\/(\d+)/);
  let tmp8 = !match;
  if (match) {
    tmp8 = match[1] >= 74;
  }
  match1 = tmp8;
  tmp4 = match;
}
if (match1) {
  const str4 = _mod16745;
  match1 = str4.match(/Chrome\/(\d+)/);
  tmp4 = match1;
}
if (match1) {
  tmp3 = +tmp4[1];
}

export default tmp3;
