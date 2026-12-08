// Module ID: 16202
// Function ID: 16203
// Dependencies: [16200]

// Module 16202
import _mod16200 from "module_16200" /* 16200 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod16200(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
