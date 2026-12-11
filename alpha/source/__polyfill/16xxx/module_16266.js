// Module ID: 16266
// Function ID: 16267
// Dependencies: [16225, 16267, 16271]

// Module 16266
import _mod16225 from "module_16225" /* 16225 */;
import _mod16267 from "module_16267" /* 16267 */;

let tmp;
const _mod16271 = tmp(16271);
const f111477 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16225(arg0);
  const tmp4 = _mod16267(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16271(arg2, tmp4);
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
const obj = { includes: f111477, indexOf: f111477 };

export default obj;
