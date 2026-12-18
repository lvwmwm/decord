// Module ID: 16569
// Function ID: 16570
// Dependencies: [16528, 16570, 16574]

// Module 16569
import _mod16528 from "module_16528" /* 16528 */;
import _mod16570 from "module_16570" /* 16570 */;

let tmp;
const _mod16574 = tmp(16574);
const f113323 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16528(arg0);
  const tmp4 = _mod16570(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16574(arg2, tmp4);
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
const obj = { includes: f113323, indexOf: f113323 };

export default obj;
