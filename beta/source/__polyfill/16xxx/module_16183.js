// Module ID: 16183
// Function ID: 16184
// Dependencies: [16142, 16184, 16188]

// Module 16183
import _mod16142 from "module_16142" /* 16142 */;
import _mod16184 from "module_16184" /* 16184 */;

let tmp;
const _mod16188 = tmp(16188);
const f110810 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16142(arg0);
  const tmp4 = _mod16184(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16188(arg2, tmp4);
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
const obj = { includes: f110810, indexOf: f110810 };

export default obj;
