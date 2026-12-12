// Module ID: 16056
// Function ID: 16057
// Dependencies: [16039]

// Module 16056
import _mod16039 from "module_16039" /* 16039 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16039(arg0, arg2);
  const tmp = new _mod16039(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
