// Module ID: 16882
// Function ID: 16883
// Dependencies: [16883]

// Module 16882
import _mod16883 from "module_16883" /* 16883 */;


export default (arg0, arg1) => {
  let tmp3 = _mod16883[arg0];
  if (!tmp3) {
    let obj = arg1;
    const tmpResult = _mod16883;
    if (!arg1) {
      obj = {};
    }
    tmpResult[arg0] = obj;
    tmp3 = obj;
  }
  return tmp3;
};
