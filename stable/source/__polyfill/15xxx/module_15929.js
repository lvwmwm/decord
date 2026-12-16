// Module ID: 15929
// Function ID: 15930
// Dependencies: [15912]

// Module 15929
import _mod15912 from "module_15912" /* 15912 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15912(arg0, arg2);
  const tmp = new _mod15912(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
