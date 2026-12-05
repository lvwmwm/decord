// Module ID: 18510
// Function ID: 18511
// Name: getDefaultOptions
// Dependencies: [18491, 18389]
// Exports: default

// Module 18510 (getDefaultOptions)
import _mod18389 from "module_18389" /* 18389 */;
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

export default function getDefaultOptions() {
  return assign.default({}, _mod18389.getDefaultOptions());
};
