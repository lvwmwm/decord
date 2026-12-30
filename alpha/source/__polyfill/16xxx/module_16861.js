// Module ID: 16861
// Function ID: 16862
// Dependencies: [16862]

// Module 16861
import _mod16862 from "module_16862" /* 16862 */;


export default (arg0, arg1) => {
  let tmp3 = _mod16862[arg0];
  if (!tmp3) {
    let obj = arg1;
    const tmpResult = _mod16862;
    if (!arg1) {
      obj = {};
    }
    tmpResult[arg0] = obj;
    tmp3 = obj;
  }
  return tmp3;
};
