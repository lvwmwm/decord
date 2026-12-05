// Module ID: 15801
// Function ID: 15802
// Dependencies: [15784]

// Module 15801
import _mod15784 from "module_15784" /* 15784 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15784(arg0, arg2);
  const tmp = new _mod15784(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
