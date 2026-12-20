// Module ID: 16598
// Function ID: 16599
// Dependencies: [16599]

// Module 16598
import _mod16599 from "module_16599" /* 16599 */;


export default (arg0, arg1) => {
  let tmp3 = _mod16599[arg0];
  if (!tmp3) {
    let obj = arg1;
    const tmpResult = _mod16599;
    if (!arg1) {
      obj = {};
    }
    tmpResult[arg0] = obj;
    tmp3 = obj;
  }
  return tmp3;
};
