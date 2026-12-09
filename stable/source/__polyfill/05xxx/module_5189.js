// Module ID: 5189
// Function ID: 5190
// Dependencies: []
// Exports: callback

// Module 5189

export function callback(f) {
  let tmp = f;
  if (typeof f === "function") {
    tmp = { f };
    const obj = { f };
  }
  return tmp;
}
