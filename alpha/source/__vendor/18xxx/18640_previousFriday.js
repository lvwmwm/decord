// Module ID: 18640
// Function ID: 18641
// Name: previousFriday
// Dependencies: [18377, 18639]
// Exports: default

// Module 18640 (previousFriday)
import requiredArgs_mod from "requiredArgs" /* 18377 */;
import previousDay_mod from "previousDay" /* 18639 */;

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
