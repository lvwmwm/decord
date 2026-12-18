// Module ID: 1572
// Function ID: 1573
// Dependencies: []
// Exports: isArrayEqual

// Module 1572

export function isArrayEqual(arr, arg1) {
  const f85009 = (item, index) => Object.is(item, closure_0[index]);
  let closure_0 = arg1;
  let tmp = arr === arg1;
  if (!tmp) {
    tmp = arr.length === arg1.length && arr.every(f85009);
    arr.length === arg1.length && arr.every(f85009);
  }
  return tmp;
}
