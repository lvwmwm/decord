// Module ID: 15530
// Function ID: 15531
// Dependencies: [15513]

// Module 15530
import _mod15513 from "module_15513" /* 15513 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15513(arg0, arg2);
  const tmp = new _mod15513(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
