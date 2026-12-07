// Module ID: 16184
// Function ID: 16185
// Dependencies: [16143, 16185, 16189]

// Module 16184
import _mod16143 from "module_16143" /* 16143 */;
import _mod16185 from "module_16185" /* 16185 */;

let tmp;
const _mod16189 = tmp(16189);
const f110844 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16143(arg0);
  const tmp4 = _mod16185(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16189(arg2, tmp4);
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
const obj = { includes: f110844, indexOf: f110844 };

export default obj;
