// Module ID: 18424
// Function ID: 18425
// Dependencies: []
// Exports: getRoundingMethod

// Module 18424
const trunc_str = "trunc";

export function getRoundingMethod(roundingMethod) {
  let tmp3;
  if (roundingMethod) {
    tmp3 = tmp[roundingMethod];
  } else {
    tmp3 = tmp[trunc_str];
  }
  return tmp3;
}
