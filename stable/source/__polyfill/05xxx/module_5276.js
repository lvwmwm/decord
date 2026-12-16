// Module ID: 5276
// Function ID: 5277
// Dependencies: []
// Exports: callback

// Module 5276

export function callback(f) {
  let tmp = f;
  if (typeof f === "function") {
    tmp = { f };
    const obj = { f };
  }
  return tmp;
}
