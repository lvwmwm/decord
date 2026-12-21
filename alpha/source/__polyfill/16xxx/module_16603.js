// Module ID: 16603
// Function ID: 16604
// Dependencies: [16604]

// Module 16603
import _mod16604 from "module_16604" /* 16604 */;


export default (arg0, arg1) => {
  let tmp3 = _mod16604[arg0];
  if (!tmp3) {
    let obj = arg1;
    const tmpResult = _mod16604;
    if (!arg1) {
      obj = {};
    }
    tmpResult[arg0] = obj;
    tmp3 = obj;
  }
  return tmp3;
};
