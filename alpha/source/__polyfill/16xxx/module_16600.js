// Module ID: 16600
// Function ID: 16601
// Dependencies: [16580, 16601]

// Module 16600
import _mod16580 from "module_16580" /* 16580 */;
import _mod16601 from "module_16601" /* 16601 */;

let tmp4;
let tmp = _mod16580.process && _mod16580.process.versions;
if (!tmp) {
  tmp = _mod16580.Deno && _mod16580.Deno.version;
  _mod16580.Deno && _mod16580.Deno.version;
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
let match1 = !tmp3 && _mod16601;
if (match1) {
  const str3 = _mod16601;
  const match = str3.match(/Edge\/(\d+)/);
  let tmp8 = !match;
  if (match) {
    tmp8 = match[1] >= 74;
  }
  match1 = tmp8;
  tmp4 = match;
}
if (match1) {
  const str4 = _mod16601;
  match1 = str4.match(/Chrome\/(\d+)/);
  tmp4 = match1;
}
if (match1) {
  tmp3 = +tmp4[1];
}

export default tmp3;
