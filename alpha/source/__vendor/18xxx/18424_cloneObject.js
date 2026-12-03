// Module ID: 18424
// Function ID: 18425
// Name: cloneObject
// Dependencies: [18425]
// Exports: default

// Module 18424 (cloneObject)
import assign_mod from "assign" /* 18425 */;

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
