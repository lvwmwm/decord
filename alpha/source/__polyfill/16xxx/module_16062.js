// Module ID: 16062
// Function ID: 16063
// Dependencies: [16060]

// Module 16062
import _mod16060 from "module_16060" /* 16060 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod16060(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
