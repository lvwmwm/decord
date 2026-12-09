// Module ID: 5274
// Function ID: 5275
// Dependencies: []
// Exports: callback

// Module 5274

export function callback(f) {
  let tmp = f;
  if (typeof f === "function") {
    tmp = { f };
    const obj = { f };
  }
  return tmp;
}
