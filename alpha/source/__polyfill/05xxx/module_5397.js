// Module ID: 5397
// Function ID: 5398
// Dependencies: []
// Exports: callback

// Module 5397

export function callback(f) {
  let tmp = f;
  if (typeof f === "function") {
    tmp = { f };
    const obj = { f };
  }
  return tmp;
}
