// Module ID: 16407
// Function ID: 16408
// Dependencies: [16366, 16408, 16412]

// Module 16407
import _mod16366 from "module_16366" /* 16366 */;
import _mod16408 from "module_16408" /* 16408 */;

let tmp;
const _mod16412 = tmp(16412);
const f112511 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16366(arg0);
  const tmp4 = _mod16408(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16412(arg2, tmp4);
    const tmp16 = c0;
    if (tmp16) {
      if (arg1 != arg1) {
        if (tmp4 > sum) {
          while (tmp3[+sum] == tmp3[+sum]) {
            sum = tmp7 + 1;
          }
          return true;
        }
      }
      return !c0 && -1;
    }
    let sum1 = sum;
    if (tmp4 > sum) {
      let num;
      while (true) {
        num = c0;
        if (c0) {
          if (tmp3[sum1] === arg1) {
            break;
          }
        }
        sum1 = sum1 + 1;
      }
      if (!num) {
        num = sum1;
      }
      if (!num) {
        num = 0;
      }
      return num;
    }
  }
};
let c0 = false;
const obj = { includes: f112511, indexOf: f112511 };

export default obj;
