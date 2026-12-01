// Module ID: 15529
// Function ID: 15530
// Dependencies: [15512]

// Module 15529
import _mod15512 from "module_15512" /* 15512 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15512(arg0, arg2);
  const tmp = new _mod15512(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
