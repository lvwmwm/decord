// Module ID: 16285
// Function ID: 16286
// Dependencies: [16286]

// Module 16285
import _mod16286 from "module_16286" /* 16286 */;


export default (arg0, arg1) => {
  let tmp3 = _mod16286[arg0];
  if (!tmp3) {
    let obj = arg1;
    const tmpResult = _mod16286;
    if (!arg1) {
      obj = {};
    }
    tmpResult[arg0] = obj;
    tmp3 = obj;
  }
  return tmp3;
};
