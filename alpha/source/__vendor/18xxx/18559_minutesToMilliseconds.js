// Module ID: 18559
// Function ID: 18560
// Name: minutesToMilliseconds
// Dependencies: [18311, 18343]
// Exports: default

// Module 18559 (minutesToMilliseconds)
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

export default function minutesToMilliseconds(arg0) {
  requiredArgs.default(1, arguments);
  return Math.floor(arg0 * daysInWeek.millisecondsInMinute);
};
