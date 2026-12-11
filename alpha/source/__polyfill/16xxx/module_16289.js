// Module ID: 16289
// Function ID: 16290
// Dependencies: [16287]

// Module 16289
import _mod16287 from "module_16287" /* 16287 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod16287(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
