// Module ID: 16520
// Function ID: 16521
// Dependencies: [16506]

// Module 16520
import _mod16506 from "module_16506" /* 16506 */;


export default (arg0, arg1, arg2) => {
  const compare = new _mod16506(arg0, arg2).compare;
  new _mod16506(arg0, arg2);
  const tmp2 = new _mod16506(arg1, arg2);
  return compare(tmp2);
};
