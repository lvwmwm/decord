// Module ID: 5277
// Function ID: 5278
// Dependencies: []
// Exports: callback

// Module 5277

export function callback(f) {
  let tmp = f;
  if (typeof f === "function") {
    tmp = { f };
    const obj = { f };
  }
  return tmp;
}
