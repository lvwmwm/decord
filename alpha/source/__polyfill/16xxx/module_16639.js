// Module ID: 16639
// Function ID: 16640
// Dependencies: [16637]

// Module 16639
import _mod16637 from "module_16637" /* 16637 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod16637(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
