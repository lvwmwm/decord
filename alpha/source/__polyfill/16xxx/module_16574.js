// Module ID: 16574
// Function ID: 16575
// Dependencies: [16557]

// Module 16574
import _mod16557 from "module_16557" /* 16557 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16557(arg0, arg2);
  const tmp = new _mod16557(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
