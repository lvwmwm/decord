// Module ID: 16191
// Function ID: 16192
// Dependencies: [16174]

// Module 16191
import _mod16174 from "module_16174" /* 16174 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16174(arg0, arg2);
  const tmp = new _mod16174(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
