// Module ID: 16031
// Function ID: 16032
// Dependencies: [16011, 16032]

// Module 16031
import _mod16011 from "module_16011" /* 16011 */;
import _mod16032 from "module_16032" /* 16032 */;

let tmp4;
let tmp = _mod16011.process && _mod16011.process.versions;
if (!tmp) {
  tmp = _mod16011.Deno && _mod16011.Deno.version;
  _mod16011.Deno && _mod16011.Deno.version;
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
let match1 = !tmp3 && _mod16032;
if (match1) {
  const str3 = _mod16032;
  const match = str3.match(/Edge\/(\d+)/);
  let tmp8 = !match;
  if (match) {
    tmp8 = match[1] >= 74;
  }
  match1 = tmp8;
  tmp4 = match;
}
if (match1) {
  const str4 = _mod16032;
  match1 = str4.match(/Chrome\/(\d+)/);
  tmp4 = match1;
}
if (match1) {
  tmp3 = +tmp4[1];
}

export default tmp3;
