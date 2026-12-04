// Module ID: 15823
// Function ID: 15824
// Dependencies: [15812]

// Module 15823
import _mod15812 from "module_15812" /* 15812 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15812(arg0, arg2);
  const tmp = new _mod15812(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
