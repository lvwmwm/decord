// Module ID: 16159
// Function ID: 16160
// Dependencies: [16139, 16160]

// Module 16159
import _mod16139 from "module_16139" /* 16139 */;
import _mod16160 from "module_16160" /* 16160 */;

let tmp4;
let tmp = _mod16139.process && _mod16139.process.versions;
if (!tmp) {
  tmp = _mod16139.Deno && _mod16139.Deno.version;
  _mod16139.Deno && _mod16139.Deno.version;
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
let match1 = !tmp3 && _mod16160;
if (match1) {
  const str3 = _mod16160;
  const match = str3.match(/Edge\/(\d+)/);
  let tmp8 = !match;
  if (match) {
    tmp8 = match[1] >= 74;
  }
  match1 = tmp8;
  tmp4 = match;
}
if (match1) {
  const str4 = _mod16160;
  match1 = str4.match(/Chrome\/(\d+)/);
  tmp4 = match1;
}
if (match1) {
  tmp3 = +tmp4[1];
}

export default tmp3;
