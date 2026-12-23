// Module ID: 5458
// Function ID: 5459
// Dependencies: []
// Exports: callback

// Module 5458

export function callback(f) {
  let tmp = f;
  if (typeof f === "function") {
    tmp = { f };
    const obj = { f };
  }
  return tmp;
}
