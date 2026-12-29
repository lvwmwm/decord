// Module ID: 16829
// Function ID: 16830
// Dependencies: [16788, 16830, 16834]

// Module 16829
import _mod16788 from "module_16788" /* 16788 */;
import _mod16830 from "module_16830" /* 16830 */;

let tmp;
const _mod16834 = tmp(16834);
const f114745 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16788(arg0);
  const tmp4 = _mod16830(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16834(arg2, tmp4);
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
const obj = { includes: f114745, indexOf: f114745 };

export default obj;
