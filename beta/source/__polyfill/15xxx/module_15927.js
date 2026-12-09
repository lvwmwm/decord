// Module ID: 15927
// Function ID: 15928
// Dependencies: [15910]

// Module 15927
import _mod15910 from "module_15910" /* 15910 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15910(arg0, arg2);
  const tmp = new _mod15910(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
