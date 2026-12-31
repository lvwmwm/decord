// Module ID: 16658
// Function ID: 16659
// Dependencies: [16641]

// Module 16658
import _mod16641 from "module_16641" /* 16641 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16641(arg0, arg2);
  const tmp = new _mod16641(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
