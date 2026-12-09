// Module ID: 15968
// Function ID: 15969
// Dependencies: [15951]

// Module 15968
import _mod15951 from "module_15951" /* 15951 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15951(arg0, arg2);
  const tmp = new _mod15951(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
