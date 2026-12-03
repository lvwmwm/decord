// Module ID: 18358
// Function ID: 18359
// Dependencies: []
// Exports: getRoundingMethod

// Module 18358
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
