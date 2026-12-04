// Module ID: 5306
// Function ID: 5307
// Dependencies: []
// Exports: callback

// Module 5306

export function callback(f) {
  let tmp = f;
  if (typeof f === "function") {
    tmp = { f };
    const obj = { f };
  }
  return tmp;
}
