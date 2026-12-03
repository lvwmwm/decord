// Module ID: 15988
// Function ID: 15989
// Dependencies: [15947, 15989, 15993]

// Module 15988
import _mod15947 from "module_15947" /* 15947 */;
import _mod15989 from "module_15989" /* 15989 */;

let tmp;
const _mod15993 = tmp(15993);
const f111189 = (arg0, arg1, arg2) => {
  const tmp3 = _mod15947(arg0);
  const tmp4 = _mod15989(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod15993(arg2, tmp4);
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
const obj = { includes: f111189, indexOf: f111189 };

export default obj;
