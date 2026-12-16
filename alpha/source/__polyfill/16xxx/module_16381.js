// Module ID: 16381
// Function ID: 16382
// Dependencies: [16361, 16382]

// Module 16381
import _mod16361 from "module_16361" /* 16361 */;
import _mod16382 from "module_16382" /* 16382 */;

let tmp4;
let tmp = _mod16361.process && _mod16361.process.versions;
if (!tmp) {
  tmp = _mod16361.Deno && _mod16361.Deno.version;
  _mod16361.Deno && _mod16361.Deno.version;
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
let match1 = !tmp3 && _mod16382;
if (match1) {
  const str3 = _mod16382;
  const match = str3.match(/Edge\/(\d+)/);
  let tmp8 = !match;
  if (match) {
    tmp8 = match[1] >= 74;
  }
  match1 = tmp8;
  tmp4 = match;
}
if (match1) {
  const str4 = _mod16382;
  match1 = str4.match(/Chrome\/(\d+)/);
  tmp4 = match1;
}
if (match1) {
  tmp3 = +tmp4[1];
}

export default tmp3;
