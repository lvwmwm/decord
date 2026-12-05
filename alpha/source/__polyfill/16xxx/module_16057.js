// Module ID: 16057
// Function ID: 16058
// Dependencies: [16016, 16058, 16062]

// Module 16057
import _mod16016 from "module_16016" /* 16016 */;
import _mod16058 from "module_16058" /* 16058 */;

let tmp;
const _mod16062 = tmp(16062);
const f111505 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16016(arg0);
  const tmp4 = _mod16058(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16062(arg2, tmp4);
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
const obj = { includes: f111505, indexOf: f111505 };

export default obj;
