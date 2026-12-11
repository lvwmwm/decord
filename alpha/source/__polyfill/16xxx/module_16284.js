// Module ID: 16284
// Function ID: 16285
// Dependencies: [16243, 16285, 16289]

// Module 16284
import _mod16243 from "module_16243" /* 16243 */;
import _mod16285 from "module_16285" /* 16285 */;

let tmp;
const _mod16289 = tmp(16289);
const f111631 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16243(arg0);
  const tmp4 = _mod16285(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16289(arg2, tmp4);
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
const obj = { includes: f111631, indexOf: f111631 };

export default obj;
