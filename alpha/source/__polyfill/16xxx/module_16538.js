// Module ID: 16538
// Function ID: 16539
// Dependencies: [16539]

// Module 16538
import _mod16539 from "module_16539" /* 16539 */;


export default (arg0, arg1) => {
  let tmp3 = _mod16539[arg0];
  if (!tmp3) {
    let obj = arg1;
    const tmpResult = _mod16539;
    if (!arg1) {
      obj = {};
    }
    tmpResult[arg0] = obj;
    tmp3 = obj;
  }
  return tmp3;
};
