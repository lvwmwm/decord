// Module ID: 18314
// Function ID: 18315
// Name: isWeekend
// Dependencies: [18310, 18311]
// Exports: default

// Module 18314 (isWeekend)
import toDate_mod from "toDate" /* 18310 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let tmp3;
let tmp5;
let toDate = toDate_mod;
if (!toDate) {
  tmp3 = { default: toDate };
  const obj = { default: toDate };
} else {
  tmp3 = toDate;
}
toDate = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  tmp5 = { default: requiredArgs };
  const obj2 = { default: requiredArgs };
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isWeekend(arg0) {
  requiredArgs.default(1, arguments);
  const defaultResult1 = toDate.default(arg0);
  const day = defaultResult1.getDay();
  return 0 === day || 6 === day;
};
