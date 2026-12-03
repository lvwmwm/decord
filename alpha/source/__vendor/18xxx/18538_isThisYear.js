// Module ID: 18538
// Function ID: 18539
// Name: isThisYear
// Dependencies: [18530, 18311]
// Exports: default

// Module 18538 (isThisYear)
import isSameYear_mod from "isSameYear" /* 18530 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let tmp3;
let tmp5;
let isSameYear = isSameYear_mod;
if (!isSameYear) {
  tmp3 = { default: isSameYear };
  const obj = { default: isSameYear };
} else {
  tmp3 = isSameYear;
}
isSameYear = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  tmp5 = { default: requiredArgs };
  const obj2 = { default: requiredArgs };
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isThisYear(arg0) {
  requiredArgs.default(1, arguments);
  return isSameYear.default(arg0, Date.now());
};
