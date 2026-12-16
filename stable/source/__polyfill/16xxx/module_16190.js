// Module ID: 16190
// Function ID: 16191
// Dependencies: [16188]

// Module 16190
import _mod16188 from "module_16188" /* 16188 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod16188(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
