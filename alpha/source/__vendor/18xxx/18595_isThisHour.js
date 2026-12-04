// Module ID: 18595
// Function ID: 18596
// Name: isThisHour
// Dependencies: [18584, 18375]
// Exports: default

// Module 18595 (isThisHour)
import isSameHour_mod from "isSameHour" /* 18584 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let tmp3;
let tmp5;
let isSameHour = isSameHour_mod;
if (!isSameHour) {
  tmp3 = { default: isSameHour };
  const obj = { default: isSameHour };
} else {
  tmp3 = isSameHour;
}
isSameHour = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  tmp5 = { default: requiredArgs };
  const obj2 = { default: requiredArgs };
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isThisHour(arg0) {
  requiredArgs.default(1, arguments);
  return isSameHour.default(Date.now(), arg0);
};
