// Module ID: 15928
// Function ID: 15929
// Dependencies: [15911]

// Module 15928
import _mod15911 from "module_15911" /* 15911 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15911(arg0, arg2);
  const tmp = new _mod15911(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
