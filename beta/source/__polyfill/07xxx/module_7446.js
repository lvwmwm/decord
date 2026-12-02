// Module ID: 7446
// Function ID: 7447
// Dependencies: []
// Exports: findLastIndex

// Module 7446

export function findLastIndex(arg0, fn) {
  let diff = arg0.length - 1;
  if (0 <= diff) {
    while (!fn(arg0[diff])) {
      diff = diff - 1;
    }
    return diff;
  }
  return -1;
}
