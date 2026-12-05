// Module ID: 15824
// Function ID: 15825
// Dependencies: [15813]

// Module 15824
import _mod15813 from "module_15813" /* 15813 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15813(arg0, arg2);
  const tmp = new _mod15813(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
