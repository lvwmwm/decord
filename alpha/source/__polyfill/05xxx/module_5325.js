// Module ID: 5325
// Function ID: 5326
// Dependencies: []
// Exports: callback

// Module 5325

export function callback(f) {
  let tmp = f;
  if (typeof f === "function") {
    tmp = { f };
    const obj = { f };
  }
  return tmp;
}
