// Module ID: 15732
// Function ID: 15733
// Dependencies: [15715]

// Module 15732
import _mod15715 from "module_15715" /* 15715 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15715(arg0, arg2);
  const tmp = new _mod15715(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
