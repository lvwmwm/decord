// Module ID: 16253
// Function ID: 16254
// Dependencies: [16254]

// Module 16253
import _mod16254 from "module_16254" /* 16254 */;


export default (arg0, arg1) => {
  let tmp3 = _mod16254[arg0];
  if (!tmp3) {
    let obj = arg1;
    const tmpResult = _mod16254;
    if (!arg1) {
      obj = {};
    }
    tmpResult[arg0] = obj;
    tmp3 = obj;
  }
  return tmp3;
};
