// Module ID: 2038
// Function ID: 2039
// Name: extend
// Dependencies: []
// Exports: extend

// Module 2038 (extend)

export function extend(arg0) {
  let num;
  const callResult = slice.call(arguments, 1);
  const length = callResult.length;
  for (let num = 0; num < length; num = num + 1) {
    let tmp = callResult[num];
    if (tmp) {
      for (const key10018 in tmp) {
        if (!hasOwnProperty.call(tmp, key10018)) {
          continue;
        } else {
          arg0[key10018] = tmp[key10018];
          continue;
        }
        continue;
      }
    }
  }
  return arg0;
}
export const hop = hasOwnProperty;
