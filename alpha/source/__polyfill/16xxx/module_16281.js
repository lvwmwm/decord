// Module ID: 16281
// Function ID: 16282
// Dependencies: [16282]

// Module 16281
import _mod16282 from "module_16282" /* 16282 */;


export default (arg0, arg1) => {
  let tmp3 = _mod16282[arg0];
  if (!tmp3) {
    let obj = arg1;
    const tmpResult = _mod16282;
    if (!arg1) {
      obj = {};
    }
    tmpResult[arg0] = obj;
    tmp3 = obj;
  }
  return tmp3;
};
