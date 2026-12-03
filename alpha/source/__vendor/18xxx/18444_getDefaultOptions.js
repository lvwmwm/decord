// Module ID: 18444
// Function ID: 18445
// Name: getDefaultOptions
// Dependencies: [18425, 18323]
// Exports: default

// Module 18444 (getDefaultOptions)
import _mod18323 from "module_18323" /* 18323 */;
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

export default function getDefaultOptions() {
  return assign.default({}, _mod18323.getDefaultOptions());
};
