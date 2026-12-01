// Module ID: 15787
// Function ID: 15788
// Dependencies: [15746, 15788, 15792]

// Module 15787
import _mod15746 from "module_15746" /* 15746 */;
import _mod15788 from "module_15788" /* 15788 */;

let tmp;
const _mod15792 = tmp(15792);
const f109216 = (arg0, arg1, arg2) => {
  const tmp3 = _mod15746(arg0);
  const tmp4 = _mod15788(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod15792(arg2, tmp4);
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
const obj = { includes: f109216, indexOf: f109216 };

export default obj;
