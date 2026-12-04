// Module ID: 18638
// Function ID: 18639
// Name: previousFriday
// Dependencies: [18375, 18637]
// Exports: default

// Module 18638 (previousFriday)
import requiredArgs_mod from "requiredArgs" /* 18375 */;
import previousDay_mod from "previousDay" /* 18637 */;

let tmp3;
let tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  tmp3 = { default: requiredArgs };
  const obj = { default: requiredArgs };
} else {
  tmp3 = requiredArgs;
}
requiredArgs = tmp3;
let previousDay = previousDay_mod;
if (!previousDay) {
  tmp5 = { default: previousDay };
  const obj2 = { default: previousDay };
} else {
  tmp5 = previousDay;
}
previousDay = tmp5;

export default function previousFriday(arg0) {
  requiredArgs.default(1, arguments);
  return previousDay.default(arg0, 5);
};
