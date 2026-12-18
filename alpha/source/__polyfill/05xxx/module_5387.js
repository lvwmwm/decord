// Module ID: 5387
// Function ID: 5388
// Dependencies: []
// Exports: callback

// Module 5387

export function callback(f) {
  let tmp = f;
  if (typeof f === "function") {
    tmp = { f };
    const obj = { f };
  }
  return tmp;
}
