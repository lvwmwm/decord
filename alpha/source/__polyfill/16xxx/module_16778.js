// Module ID: 16778
// Function ID: 16779
// Dependencies: [16737, 16779, 16783]

// Module 16778
import _mod16737 from "module_16737" /* 16737 */;
import _mod16779 from "module_16779" /* 16779 */;

let tmp;
const _mod16783 = tmp(16783);
const f114477 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16737(arg0);
  const tmp4 = _mod16779(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16783(arg2, tmp4);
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
const obj = { includes: f114477, indexOf: f114477 };

export default obj;
