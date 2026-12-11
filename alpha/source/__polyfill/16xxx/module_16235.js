// Module ID: 16235
// Function ID: 16236
// Dependencies: [16236]

// Module 16235
import _mod16236 from "module_16236" /* 16236 */;


export default (arg0, arg1) => {
  let tmp3 = _mod16236[arg0];
  if (!tmp3) {
    let obj = arg1;
    const tmpResult = _mod16236;
    if (!arg1) {
      obj = {};
    }
    tmpResult[arg0] = obj;
    tmp3 = obj;
  }
  return tmp3;
};
