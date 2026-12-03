// Module ID: 1568
// Function ID: 1569
// Dependencies: []
// Exports: isArrayEqual

// Module 1568

export function isArrayEqual(arr, arg1) {
  const f83835 = (item, index) => Object.is(item, closure_0[index]);
  let closure_0 = arg1;
  let tmp = arr === arg1;
  if (!tmp) {
    tmp = arr.length === arg1.length && arr.every(f83835);
    arr.length === arg1.length && arr.every(f83835);
  }
  return tmp;
}
