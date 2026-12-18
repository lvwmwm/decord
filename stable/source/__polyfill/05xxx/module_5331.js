// Module ID: 5331
// Function ID: 5332
// Dependencies: []
// Exports: callback

// Module 5331

export function callback(f) {
  let tmp = f;
  if (typeof f === "function") {
    tmp = { f };
    const obj = { f };
  }
  return tmp;
}
