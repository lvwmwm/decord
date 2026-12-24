// Module ID: 16774
// Function ID: 16775
// Dependencies: [16772]

// Module 16774
import _mod16772 from "module_16772" /* 16772 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod16772(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
