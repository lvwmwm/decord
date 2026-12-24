// Module ID: 16769
// Function ID: 16770
// Dependencies: [16728, 16770, 16774]

// Module 16769
import _mod16728 from "module_16728" /* 16728 */;
import _mod16770 from "module_16770" /* 16770 */;

let tmp;
const _mod16774 = tmp(16774);
const f114334 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16728(arg0);
  const tmp4 = _mod16770(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16774(arg2, tmp4);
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
const obj = { includes: f114334, indexOf: f114334 };

export default obj;
