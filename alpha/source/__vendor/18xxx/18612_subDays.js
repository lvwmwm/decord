// Module ID: 18612
// Function ID: 18613
// Name: subDays
// Dependencies: [18374, 18377, 18375]
// Exports: default

// Module 18612 (subDays)
import addDays_mod from "addDays" /* 18374 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;
import toInteger_mod from "toInteger" /* 18375 */;

let tmp3;
let tmp5;
let tmp7;
let addDays = addDays_mod;
if (!addDays) {
  tmp3 = { default: addDays };
  const obj = { default: addDays };
} else {
  tmp3 = addDays;
}
addDays = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  tmp5 = { default: requiredArgs };
  const obj2 = { default: requiredArgs };
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;
let toInteger = toInteger_mod;
if (!toInteger) {
  tmp7 = { default: toInteger };
  const obj3 = { default: toInteger };
} else {
  tmp7 = toInteger;
}
toInteger = tmp7;

export default function subDays(parseISOResult1, arg1) {
  requiredArgs.default(2, arguments);
  return addDays.default(parseISOResult1, -toInteger.default(arg1));
};
