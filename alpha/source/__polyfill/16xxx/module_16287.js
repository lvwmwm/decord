// Module ID: 16287
// Function ID: 16288
// Dependencies: [16267, 16288]

// Module 16287
import _mod16267 from "module_16267" /* 16267 */;
import _mod16288 from "module_16288" /* 16288 */;

let tmp4;
let tmp = _mod16267.process && _mod16267.process.versions;
if (!tmp) {
  tmp = _mod16267.Deno && _mod16267.Deno.version;
  _mod16267.Deno && _mod16267.Deno.version;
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
let match1 = !tmp3 && _mod16288;
if (match1) {
  const str3 = _mod16288;
  const match = str3.match(/Edge\/(\d+)/);
  let tmp8 = !match;
  if (match) {
    tmp8 = match[1] >= 74;
  }
  match1 = tmp8;
  tmp4 = match;
}
if (match1) {
  const str4 = _mod16288;
  match1 = str4.match(/Chrome\/(\d+)/);
  tmp4 = match1;
}
if (match1) {
  tmp3 = +tmp4[1];
}

export default tmp3;
