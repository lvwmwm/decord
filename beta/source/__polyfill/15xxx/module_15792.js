// Module ID: 15792
// Function ID: 15793
// Dependencies: [15790]

// Module 15792
import _mod15790 from "module_15790" /* 15790 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod15790(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
