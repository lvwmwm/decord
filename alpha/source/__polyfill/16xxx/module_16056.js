// Module ID: 16056
// Function ID: 16057
// Dependencies: [16015, 16057, 16061]

// Module 16056
import _mod16015 from "module_16015" /* 16015 */;
import _mod16057 from "module_16057" /* 16057 */;

let tmp;
const _mod16061 = tmp(16061);
const f111491 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16015(arg0);
  const tmp4 = _mod16057(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16061(arg2, tmp4);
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
const obj = { includes: f111491, indexOf: f111491 };

export default obj;
