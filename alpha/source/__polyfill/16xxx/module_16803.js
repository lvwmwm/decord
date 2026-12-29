// Module ID: 16803
// Function ID: 16804
// Dependencies: [16783, 16804]

// Module 16803
import _mod16783 from "module_16783" /* 16783 */;
import _mod16804 from "module_16804" /* 16804 */;

let tmp4;
let tmp = _mod16783.process && _mod16783.process.versions;
if (!tmp) {
  tmp = _mod16783.Deno && _mod16783.Deno.version;
  _mod16783.Deno && _mod16783.Deno.version;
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
let match1 = !tmp3 && _mod16804;
if (match1) {
  const str3 = _mod16804;
  const match = str3.match(/Edge\/(\d+)/);
  let tmp8 = !match;
  if (match) {
    tmp8 = match[1] >= 74;
  }
  match1 = tmp8;
  tmp4 = match;
}
if (match1) {
  const str4 = _mod16804;
  match1 = str4.match(/Chrome\/(\d+)/);
  tmp4 = match1;
}
if (match1) {
  tmp3 = +tmp4[1];
}

export default tmp3;
