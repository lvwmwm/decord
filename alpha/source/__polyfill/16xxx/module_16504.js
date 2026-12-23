// Module ID: 16504
// Function ID: 16505
// Dependencies: [16487]

// Module 16504
import _mod16487 from "module_16487" /* 16487 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16487(arg0, arg2);
  const tmp = new _mod16487(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
