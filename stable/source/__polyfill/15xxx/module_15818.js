// Module ID: 15818
// Function ID: 15819
// Dependencies: [15798, 15819]

// Module 15818
import _mod15798 from "module_15798" /* 15798 */;
import _mod15819 from "module_15819" /* 15819 */;

let tmp4;
let tmp = _mod15798.process && _mod15798.process.versions;
if (!tmp) {
  tmp = _mod15798.Deno && _mod15798.Deno.version;
  _mod15798.Deno && _mod15798.Deno.version;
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
let match1 = !tmp3 && _mod15819;
if (match1) {
  const str3 = _mod15819;
  const match = str3.match(/Edge\/(\d+)/);
  let tmp8 = !match;
  if (match) {
    tmp8 = match[1] >= 74;
  }
  match1 = tmp8;
  tmp4 = match;
}
if (match1) {
  const str4 = _mod15819;
  match1 = str4.match(/Chrome\/(\d+)/);
  tmp4 = match1;
}
if (match1) {
  tmp3 = +tmp4[1];
}

export default tmp3;
