// Module ID: 15526
// Function ID: 15527
// Dependencies: [15512]

// Module 15526
import _mod15512 from "module_15512" /* 15512 */;


export default (arg0, arg1, arg2) => {
  const compare = new _mod15512(arg0, arg2).compare;
  new _mod15512(arg0, arg2);
  const tmp2 = new _mod15512(arg1, arg2);
  return compare(tmp2);
};
