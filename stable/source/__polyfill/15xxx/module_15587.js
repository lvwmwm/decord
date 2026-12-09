// Module ID: 15587
// Function ID: 15588
// Dependencies: [15570]

// Module 15587
import _mod15570 from "module_15570" /* 15570 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15570(arg0, arg2);
  const tmp = new _mod15570(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
