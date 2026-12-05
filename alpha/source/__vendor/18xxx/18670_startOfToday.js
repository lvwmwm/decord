// Module ID: 18670
// Function ID: 18671
// Name: startOfToday
// Dependencies: [18394]
// Exports: default

// Module 18670 (startOfToday)
import startOfDay_mod from "startOfDay" /* 18394 */;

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
