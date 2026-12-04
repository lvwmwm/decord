// Module ID: 18488
// Function ID: 18489
// Name: cloneObject
// Dependencies: [18489]
// Exports: default

// Module 18488 (cloneObject)
import assign_mod from "assign" /* 18489 */;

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
