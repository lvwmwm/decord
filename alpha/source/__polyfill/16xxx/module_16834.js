// Module ID: 16834
// Function ID: 16835
// Dependencies: [16832]

// Module 16834
import _mod16832 from "module_16832" /* 16832 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod16832(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
