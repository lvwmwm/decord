// Module ID: 18647
// Function ID: 18648
// Name: quartersToMonths
// Dependencies: [18377, 18409]
// Exports: default

// Module 18647 (quartersToMonths)
import daysInWeek from "daysInWeek" /* 18409 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;

let tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  tmp3 = { default: requiredArgs };
  const obj = { default: requiredArgs };
} else {
  tmp3 = requiredArgs;
}
requiredArgs = tmp3;

export default function quartersToMonths(arg0) {
  requiredArgs.default(1, arguments);
  return Math.floor(arg0 * daysInWeek.monthsInQuarter);
};
