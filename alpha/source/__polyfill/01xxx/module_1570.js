// Module ID: 1570
// Function ID: 1571
// Dependencies: []
// Exports: isArrayEqual

// Module 1570

export function isArrayEqual(arr, arg1) {
  const f83804 = (item, index) => Object.is(item, closure_0[index]);
  let closure_0 = arg1;
  let tmp = arr === arg1;
  if (!tmp) {
    tmp = arr.length === arg1.length && arr.every(f83804);
    arr.length === arg1.length && arr.every(f83804);
  }
  return tmp;
}
