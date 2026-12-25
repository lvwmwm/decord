// Module ID: 16515
// Function ID: 16516
// Dependencies: [16498]

// Module 16515
import _mod16498 from "module_16498" /* 16498 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16498(arg0, arg2);
  const tmp = new _mod16498(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
