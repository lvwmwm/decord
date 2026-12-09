// Module ID: 16188
// Function ID: 16189
// Dependencies: [16186]

// Module 16188
import _mod16186 from "module_16186" /* 16186 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod16186(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
