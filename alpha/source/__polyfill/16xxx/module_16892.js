// Module ID: 16892
// Function ID: 16893
// Dependencies: [16851, 16893, 16897]

// Module 16892
import _mod16851 from "module_16851" /* 16851 */;
import _mod16893 from "module_16893" /* 16893 */;

let tmp;
const _mod16897 = tmp(16897);
const f115184 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16851(arg0);
  const tmp4 = _mod16893(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16897(arg2, tmp4);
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
const obj = { includes: f115184, indexOf: f115184 };

export default obj;
