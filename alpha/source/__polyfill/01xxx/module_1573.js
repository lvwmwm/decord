// Module ID: 1573
// Function ID: 1574
// Dependencies: []
// Exports: isArrayEqual

// Module 1573

export function isArrayEqual(arr, arg1) {
  const f85415 = (item, index) => Object.is(item, closure_0[index]);
  let closure_0 = arg1;
  let tmp = arr === arg1;
  if (!tmp) {
    tmp = arr.length === arg1.length && arr.every(f85415);
    arr.length === arg1.length && arr.every(f85415);
  }
  return tmp;
}
