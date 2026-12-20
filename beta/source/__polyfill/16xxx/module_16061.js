// Module ID: 16061
// Function ID: 16062
// Dependencies: [16044]

// Module 16061
import _mod16044 from "module_16044" /* 16044 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16044(arg0, arg2);
  const tmp = new _mod16044(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
