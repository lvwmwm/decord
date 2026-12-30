// Module ID: 16897
// Function ID: 16898
// Dependencies: [16895]

// Module 16897
import _mod16895 from "module_16895" /* 16895 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod16895(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
