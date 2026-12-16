// Module ID: 16150
// Function ID: 16151
// Dependencies: [16133]

// Module 16150
import _mod16133 from "module_16133" /* 16133 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16133(arg0, arg2);
  const tmp = new _mod16133(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
