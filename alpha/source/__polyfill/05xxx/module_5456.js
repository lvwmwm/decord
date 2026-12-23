// Module ID: 5456
// Function ID: 5457
// Dependencies: []
// Exports: callback

// Module 5456

export function callback(f) {
  let tmp = f;
  if (typeof f === "function") {
    tmp = { f };
    const obj = { f };
  }
  return tmp;
}
