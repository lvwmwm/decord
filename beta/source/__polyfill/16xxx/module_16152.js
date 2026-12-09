// Module ID: 16152
// Function ID: 16153
// Dependencies: [16153]

// Module 16152
import _mod16153 from "module_16153" /* 16153 */;


export default (arg0, arg1) => {
  let tmp3 = _mod16153[arg0];
  if (!tmp3) {
    let obj = arg1;
    const tmpResult = _mod16153;
    if (!arg1) {
      obj = {};
    }
    tmpResult[arg0] = obj;
    tmp3 = obj;
  }
  return tmp3;
};
