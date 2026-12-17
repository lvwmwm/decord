// Module ID: 5402
// Function ID: 5403
// Dependencies: []
// Exports: callback

// Module 5402

export function callback(f) {
  let tmp = f;
  if (typeof f === "function") {
    tmp = { f };
    const obj = { f };
  }
  return tmp;
}
