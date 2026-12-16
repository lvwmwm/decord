// Module ID: 16154
// Function ID: 16155
// Dependencies: [16155]

// Module 16154
import _mod16155 from "module_16155" /* 16155 */;


export default (arg0, arg1) => {
  let tmp3 = _mod16155[arg0];
  if (!tmp3) {
    let obj = arg1;
    const tmpResult = _mod16155;
    if (!arg1) {
      obj = {};
    }
    tmpResult[arg0] = obj;
    tmp3 = obj;
  }
  return tmp3;
};
