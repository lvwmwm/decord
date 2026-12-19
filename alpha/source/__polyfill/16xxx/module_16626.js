// Module ID: 16626
// Function ID: 16627
// Dependencies: [16585, 16627, 16631]

// Module 16626
import _mod16585 from "module_16585" /* 16585 */;
import _mod16627 from "module_16627" /* 16627 */;

let tmp;
const _mod16631 = tmp(16631);
const f113557 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16585(arg0);
  const tmp4 = _mod16627(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16631(arg2, tmp4);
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
const obj = { includes: f113557, indexOf: f113557 };

export default obj;
