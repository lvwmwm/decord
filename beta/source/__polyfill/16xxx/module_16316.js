// Module ID: 16316
// Function ID: 16317
// Dependencies: [16275, 16317, 16321]

// Module 16316
import _mod16275 from "module_16275" /* 16275 */;
import _mod16317 from "module_16317" /* 16317 */;

let tmp;
const _mod16321 = tmp(16321);
const f111996 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16275(arg0);
  const tmp4 = _mod16317(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16321(arg2, tmp4);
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
const obj = { includes: f111996, indexOf: f111996 };

export default obj;
