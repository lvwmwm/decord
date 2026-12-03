// Module ID: 18393
// Function ID: 18394
// Name: endOfToday
// Dependencies: [18364]
// Exports: default

// Module 18393 (endOfToday)
import endOfDay_mod from "endOfDay" /* 18364 */;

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
