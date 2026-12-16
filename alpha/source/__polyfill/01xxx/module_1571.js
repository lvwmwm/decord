// Module ID: 1571
// Function ID: 1572
// Dependencies: []
// Exports: isArrayEqual

// Module 1571

export function isArrayEqual(arr, arg1) {
  const f84605 = (item, index) => Object.is(item, closure_0[index]);
  let closure_0 = arg1;
  let tmp = arr === arg1;
  if (!tmp) {
    tmp = arr.length === arg1.length && arr.every(f84605);
    arr.length === arg1.length && arr.every(f84605);
  }
  return tmp;
}
