// Module ID: 16405
// Function ID: 16406
// Dependencies: [16364, 16406, 16410]

// Module 16405
import _mod16364 from "module_16364" /* 16364 */;
import _mod16406 from "module_16406" /* 16406 */;

let tmp;
const _mod16410 = tmp(16410);
const f112479 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16364(arg0);
  const tmp4 = _mod16406(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16410(arg2, tmp4);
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
const obj = { includes: f112479, indexOf: f112479 };

export default obj;
