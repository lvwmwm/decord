// Module ID: 15849
// Function ID: 15850
// Dependencies: [15847]

// Module 15849
import _mod15847 from "module_15847" /* 15847 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod15847(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
