// Module ID: 16376
// Function ID: 16377
// Dependencies: [16377]

// Module 16376
import _mod16377 from "module_16377" /* 16377 */;


export default (arg0, arg1) => {
  let tmp3 = _mod16377[arg0];
  if (!tmp3) {
    let obj = arg1;
    const tmpResult = _mod16377;
    if (!arg1) {
      obj = {};
    }
    tmpResult[arg0] = obj;
    tmp3 = obj;
  }
  return tmp3;
};
