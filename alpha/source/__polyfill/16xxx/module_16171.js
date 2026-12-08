// Module ID: 16171
// Function ID: 16172
// Dependencies: [16151, 16172]

// Module 16171
import _mod16151 from "module_16151" /* 16151 */;
import _mod16172 from "module_16172" /* 16172 */;

let tmp4;
let tmp = _mod16151.process && _mod16151.process.versions;
if (!tmp) {
  tmp = _mod16151.Deno && _mod16151.Deno.version;
  _mod16151.Deno && _mod16151.Deno.version;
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
let match1 = !tmp3 && _mod16172;
if (match1) {
  const str3 = _mod16172;
  const match = str3.match(/Edge\/(\d+)/);
  let tmp8 = !match;
  if (match) {
    tmp8 = match[1] >= 74;
  }
  match1 = tmp8;
  tmp4 = match;
}
if (match1) {
  const str4 = _mod16172;
  match1 = str4.match(/Chrome\/(\d+)/);
  tmp4 = match1;
}
if (match1) {
  tmp3 = +tmp4[1];
}

export default tmp3;
