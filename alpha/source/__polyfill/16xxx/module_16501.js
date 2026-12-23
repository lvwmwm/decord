// Module ID: 16501
// Function ID: 16502
// Dependencies: [16487]

// Module 16501
import _mod16487 from "module_16487" /* 16487 */;


export default (arg0, arg1, arg2) => {
  const compare = new _mod16487(arg0, arg2).compare;
  new _mod16487(arg0, arg2);
  const tmp2 = new _mod16487(arg1, arg2);
  return compare(tmp2);
};
