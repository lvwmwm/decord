// Module ID: 16271
// Function ID: 16272
// Dependencies: [16269]

// Module 16271
import _mod16269 from "module_16269" /* 16269 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod16269(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
