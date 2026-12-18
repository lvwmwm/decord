// Module ID: 16314
// Function ID: 16315
// Dependencies: [16297]

// Module 16314
import _mod16297 from "module_16297" /* 16297 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16297(arg0, arg2);
  const tmp = new _mod16297(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
