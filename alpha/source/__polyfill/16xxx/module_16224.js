// Module ID: 16224
// Function ID: 16225
// Dependencies: [16183, 16225, 16229]

// Module 16224
import _mod16183 from "module_16183" /* 16183 */;
import _mod16225 from "module_16225" /* 16225 */;

let tmp;
const _mod16229 = tmp(16229);
const f111274 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16183(arg0);
  const tmp4 = _mod16225(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16229(arg2, tmp4);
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
const obj = { includes: f111274, indexOf: f111274 };

export default obj;
