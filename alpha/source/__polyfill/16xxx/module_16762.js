// Module ID: 16762
// Function ID: 16763
// Dependencies: [16760]

// Module 16762
import _mod16760 from "module_16760" /* 16760 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod16760(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
