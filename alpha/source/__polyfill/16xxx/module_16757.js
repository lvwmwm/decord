// Module ID: 16757
// Function ID: 16758
// Dependencies: [16716, 16758, 16762]

// Module 16757
import _mod16716 from "module_16716" /* 16716 */;
import _mod16758 from "module_16758" /* 16758 */;

let tmp;
const _mod16762 = tmp(16762);
const f114188 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16716(arg0);
  const tmp4 = _mod16758(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16762(arg2, tmp4);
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
const obj = { includes: f114188, indexOf: f114188 };

export default obj;
