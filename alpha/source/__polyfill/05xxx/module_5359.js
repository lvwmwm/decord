// Module ID: 5359
// Function ID: 5360
// Dependencies: []
// Exports: callback

// Module 5359

export function callback(f) {
  let tmp = f;
  if (typeof f === "function") {
    tmp = { f };
    const obj = { f };
  }
  return tmp;
}
