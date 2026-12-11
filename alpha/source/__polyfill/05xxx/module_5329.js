// Module ID: 5329
// Function ID: 5330
// Dependencies: []
// Exports: callback

// Module 5329

export function callback(f) {
  let tmp = f;
  if (typeof f === "function") {
    tmp = { f };
    const obj = { f };
  }
  return tmp;
}
