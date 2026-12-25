// Module ID: 16739
// Function ID: 16740
// Dependencies: [16740]

// Module 16739
import _mod16740 from "module_16740" /* 16740 */;


export default (arg0, arg1) => {
  let tmp3 = _mod16740[arg0];
  if (!tmp3) {
    let obj = arg1;
    const tmpResult = _mod16740;
    if (!arg1) {
      obj = {};
    }
    tmpResult[arg0] = obj;
    tmp3 = obj;
  }
  return tmp3;
};
