// Module ID: 18582
// Function ID: 18583
// Name: quartersToYears
// Dependencies: [18311, 18343]
// Exports: default

// Module 18582 (quartersToYears)
import daysInWeek from "daysInWeek" /* 18343 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  tmp3 = { default: requiredArgs };
  const obj = { default: requiredArgs };
} else {
  tmp3 = requiredArgs;
}
requiredArgs = tmp3;

export default function quartersToYears(arg0) {
  requiredArgs.default(1, arguments);
  return Math.floor(arg0 / daysInWeek.quartersInYear);
};
