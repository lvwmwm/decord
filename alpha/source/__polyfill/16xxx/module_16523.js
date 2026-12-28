// Module ID: 16523
// Function ID: 16524
// Dependencies: [16506]

// Module 16523
import _mod16506 from "module_16506" /* 16506 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16506(arg0, arg2);
  const tmp = new _mod16506(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
