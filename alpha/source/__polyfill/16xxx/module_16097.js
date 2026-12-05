// Module ID: 16097
// Function ID: 16098
// Dependencies: [16098]

// Module 16097
import _mod16098 from "module_16098" /* 16098 */;


export default (arg0, arg1) => {
  let tmp3 = _mod16098[arg0];
  if (!tmp3) {
    let obj = arg1;
    const tmpResult = _mod16098;
    if (!arg1) {
      obj = {};
    }
    tmpResult[arg0] = obj;
    tmp3 = obj;
  }
  return tmp3;
};
