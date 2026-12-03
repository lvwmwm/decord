// Module ID: 18584
// Function ID: 18585
// Name: secondsToHours
// Dependencies: [18311, 18343]
// Exports: default

// Module 18584 (secondsToHours)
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

export default function secondsToHours(arg0) {
  requiredArgs.default(1, arguments);
  return Math.floor(arg0 / daysInWeek.secondsInHour);
};
