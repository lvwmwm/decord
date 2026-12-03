// Module ID: 18604
// Function ID: 18605
// Name: startOfToday
// Dependencies: [18328]
// Exports: default

// Module 18604 (startOfToday)
import startOfDay_mod from "startOfDay" /* 18328 */;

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
