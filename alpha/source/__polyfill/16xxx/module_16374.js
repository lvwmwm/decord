// Module ID: 16374
// Function ID: 16375
// Dependencies: [16357]

// Module 16374
import _mod16357 from "module_16357" /* 16357 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16357(arg0, arg2);
  const tmp = new _mod16357(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
