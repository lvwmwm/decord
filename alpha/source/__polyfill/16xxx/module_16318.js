// Module ID: 16318
// Function ID: 16319
// Dependencies: [16316]

// Module 16318
import _mod16316 from "module_16316" /* 16316 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod16316(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
