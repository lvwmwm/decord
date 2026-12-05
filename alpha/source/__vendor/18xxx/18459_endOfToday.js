// Module ID: 18459
// Function ID: 18460
// Name: endOfToday
// Dependencies: [18430]
// Exports: default

// Module 18459 (endOfToday)
import endOfDay_mod from "endOfDay" /* 18430 */;

let tmp3;
let endOfDay = endOfDay_mod;
if (!endOfDay) {
  tmp3 = { default: endOfDay };
  const obj = { default: endOfDay };
} else {
  tmp3 = endOfDay;
}
endOfDay = tmp3;

export default function endOfToday() {
  return endOfDay.default(Date.now());
};
