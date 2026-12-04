// Module ID: 18529
// Function ID: 18530
// Name: hoursToSeconds
// Dependencies: [18375, 18407]
// Exports: default

// Module 18529 (hoursToSeconds)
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

export default function hoursToSeconds(arg0) {
  requiredArgs.default(1, arguments);
  return Math.floor(arg0 * daysInWeek.secondsInHour);
};
