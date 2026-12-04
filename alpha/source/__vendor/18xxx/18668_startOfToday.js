// Module ID: 18668
// Function ID: 18669
// Name: startOfToday
// Dependencies: [18392]
// Exports: default

// Module 18668 (startOfToday)
import startOfDay_mod from "startOfDay" /* 18392 */;

let tmp3;
let startOfDay = startOfDay_mod;
if (!startOfDay) {
  tmp3 = { default: startOfDay };
  const obj = { default: startOfDay };
} else {
  tmp3 = startOfDay;
}
startOfDay = tmp3;

export default function startOfToday() {
  return startOfDay.default(Date.now());
};
