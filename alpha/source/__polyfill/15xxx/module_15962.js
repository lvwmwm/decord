// Module ID: 15962
// Function ID: 15963
// Dependencies: [15942, 15963]

// Module 15962
import _mod15942 from "module_15942" /* 15942 */;
import _mod15963 from "module_15963" /* 15963 */;

let tmp4;
let tmp = _mod15942.process && _mod15942.process.versions;
if (!tmp) {
  tmp = _mod15942.Deno && _mod15942.Deno.version;
  _mod15942.Deno && _mod15942.Deno.version;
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
let match1 = !tmp3 && _mod15963;
if (match1) {
  const str3 = _mod15963;
  const match = str3.match(/Edge\/(\d+)/);
  let tmp8 = !match;
  if (match) {
    tmp8 = match[1] >= 74;
  }
  match1 = tmp8;
  tmp4 = match;
}
if (match1) {
  const str4 = _mod15963;
  match1 = str4.match(/Chrome\/(\d+)/);
  tmp4 = match1;
}
if (match1) {
  tmp3 = +tmp4[1];
}

export default tmp3;
