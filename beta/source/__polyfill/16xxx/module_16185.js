// Module ID: 16185
// Function ID: 16186
// Dependencies: [16144, 16186, 16190]

// Module 16185
import _mod16144 from "module_16144" /* 16144 */;
import _mod16186 from "module_16186" /* 16186 */;

let tmp;
const _mod16190 = tmp(16190);
const f110909 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16144(arg0);
  const tmp4 = _mod16186(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16190(arg2, tmp4);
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
const obj = { includes: f110909, indexOf: f110909 };

export default obj;
