// Module ID: 16379
// Function ID: 16380
// Dependencies: [16362]

// Module 16379
import _mod16362 from "module_16362" /* 16362 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16362(arg0, arg2);
  const tmp = new _mod16362(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
