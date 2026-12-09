// Module ID: 16229
// Function ID: 16230
// Dependencies: [16227]

// Module 16229
import _mod16227 from "module_16227" /* 16227 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod16227(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
