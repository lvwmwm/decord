// Module ID: 16759
// Function ID: 16760
// Dependencies: [16718, 16760, 16764]

// Module 16759
import _mod16718 from "module_16718" /* 16718 */;
import _mod16760 from "module_16760" /* 16760 */;

let tmp;
const _mod16764 = tmp(16764);
const f114218 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16718(arg0);
  const tmp4 = _mod16760(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16764(arg2, tmp4);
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
const obj = { includes: f114218, indexOf: f114218 };

export default obj;
