// Module ID: 16514
// Function ID: 16515
// Dependencies: [16497]

// Module 16514
import _mod16497 from "module_16497" /* 16497 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16497(arg0, arg2);
  const tmp = new _mod16497(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
