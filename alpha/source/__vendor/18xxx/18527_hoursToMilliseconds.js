// Module ID: 18527
// Function ID: 18528
// Name: hoursToMilliseconds
// Dependencies: [18375, 18407]
// Exports: default

// Module 18527 (hoursToMilliseconds)
import daysInWeek from "daysInWeek" /* 18407 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  tmp3 = { default: requiredArgs };
  const obj = { default: requiredArgs };
} else {
  tmp3 = requiredArgs;
}
requiredArgs = tmp3;

export default function hoursToMilliseconds(arg0) {
  requiredArgs.default(1, arguments);
  return Math.floor(arg0 * daysInWeek.millisecondsInHour);
};
