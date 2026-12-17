// Module ID: 16446
// Function ID: 16447
// Dependencies: [16405, 16447, 16451]

// Module 16446
import _mod16405 from "module_16405" /* 16405 */;
import _mod16447 from "module_16447" /* 16447 */;

let tmp;
const _mod16451 = tmp(16451);
const f112775 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16405(arg0);
  const tmp4 = _mod16447(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16451(arg2, tmp4);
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
const obj = { includes: f112775, indexOf: f112775 };

export default obj;
