// Module ID: 18508
// Function ID: 18509
// Name: getDefaultOptions
// Dependencies: [18489, 18387]
// Exports: default

// Module 18508 (getDefaultOptions)
import _mod18387 from "module_18387" /* 18387 */;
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

export default function getDefaultOptions() {
  return assign.default({}, _mod18387.getDefaultOptions());
};
