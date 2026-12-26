// Module ID: 16770
// Function ID: 16771
// Dependencies: [16729, 16771, 16775]

// Module 16770
import _mod16729 from "module_16729" /* 16729 */;
import _mod16771 from "module_16771" /* 16771 */;

let tmp;
const _mod16775 = tmp(16775);
const f114372 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16729(arg0);
  const tmp4 = _mod16771(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16775(arg2, tmp4);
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
const obj = { includes: f114372, indexOf: f114372 };

export default obj;
