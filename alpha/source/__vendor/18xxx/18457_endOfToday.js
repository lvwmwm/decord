// Module ID: 18457
// Function ID: 18458
// Name: endOfToday
// Dependencies: [18428]
// Exports: default

// Module 18457 (endOfToday)
import endOfDay_mod from "endOfDay" /* 18428 */;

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
