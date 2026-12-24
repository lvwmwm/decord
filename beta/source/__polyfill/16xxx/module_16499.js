// Module ID: 16499
// Function ID: 16500
// Dependencies: [16485]

// Module 16499
import _mod16485 from "module_16485" /* 16485 */;


export default (arg0, arg1, arg2) => {
  const compare = new _mod16485(arg0, arg2).compare;
  new _mod16485(arg0, arg2);
  const tmp2 = new _mod16485(arg1, arg2);
  return compare(tmp2);
};
