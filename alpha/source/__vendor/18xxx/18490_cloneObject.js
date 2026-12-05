// Module ID: 18490
// Function ID: 18491
// Name: cloneObject
// Dependencies: [18491]
// Exports: default

// Module 18490 (cloneObject)
import assign_mod from "assign" /* 18491 */;

let tmp3;
let assign = assign_mod;
if (!assign) {
  tmp3 = { default: assign };
  const obj = { default: assign };
} else {
  tmp3 = assign;
}
assign = tmp3;

export default function cloneObject(arg0) {
  return assign.default({}, arg0);
};
