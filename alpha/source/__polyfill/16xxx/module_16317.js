// Module ID: 16317
// Function ID: 16318
// Dependencies: [16315]

// Module 16317
import _mod16315 from "module_16315" /* 16315 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod16315(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
