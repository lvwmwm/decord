// Module ID: 16798
// Function ID: 16799
// Dependencies: [16799]

// Module 16798
import _mod16799 from "module_16799" /* 16799 */;


export default (arg0, arg1) => {
  let tmp3 = _mod16799[arg0];
  if (!tmp3) {
    let obj = arg1;
    const tmpResult = _mod16799;
    if (!arg1) {
      obj = {};
    }
    tmpResult[arg0] = obj;
    tmp3 = obj;
  }
  return tmp3;
};
