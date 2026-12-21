// Module ID: 16634
// Function ID: 16635
// Dependencies: [16593, 16635, 16639]

// Module 16634
import _mod16593 from "module_16593" /* 16593 */;
import _mod16635 from "module_16635" /* 16635 */;

let tmp;
const _mod16639 = tmp(16639);
const f113638 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16593(arg0);
  const tmp4 = _mod16635(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16639(arg2, tmp4);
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
const obj = { includes: f113638, indexOf: f113638 };

export default obj;
