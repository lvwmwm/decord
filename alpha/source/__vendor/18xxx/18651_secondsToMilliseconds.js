// Module ID: 18651
// Function ID: 18652
// Name: secondsToMilliseconds
// Dependencies: [18377, 18409]
// Exports: default

// Module 18651 (secondsToMilliseconds)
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

export default function secondsToMilliseconds(arg0) {
  requiredArgs.default(1, arguments);
  return arg0 * daysInWeek.millisecondsInSecond;
};
