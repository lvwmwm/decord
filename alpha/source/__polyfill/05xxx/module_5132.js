// Module ID: 5132
// Function ID: 5133
// Dependencies: []
// Exports: callback

// Module 5132

export function callback(f) {
  let tmp = f;
  if (typeof f === "function") {
    tmp = { f };
    const obj = { f };
  }
  return tmp;
}
