// Module ID: 16061
// Function ID: 16062
// Dependencies: [16059]

// Module 16061
import _mod16059 from "module_16059" /* 16059 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod16059(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
