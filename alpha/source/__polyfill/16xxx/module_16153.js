// Module ID: 16153
// Function ID: 16154
// Dependencies: [16154]

// Module 16153
import _mod16154 from "module_16154" /* 16154 */;


export default (arg0, arg1) => {
  let tmp3 = _mod16154[arg0];
  if (!tmp3) {
    let obj = arg1;
    const tmpResult = _mod16154;
    if (!arg1) {
      obj = {};
    }
    tmpResult[arg0] = obj;
    tmp3 = obj;
  }
  return tmp3;
};
