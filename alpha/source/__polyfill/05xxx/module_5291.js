// Module ID: 5291
// Function ID: 5292
// Dependencies: []
// Exports: callback

// Module 5291

export function callback(f) {
  let tmp = f;
  if (typeof f === "function") {
    tmp = { f };
    const obj = { f };
  }
  return tmp;
}
