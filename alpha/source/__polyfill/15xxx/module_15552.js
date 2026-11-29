// Module ID: 15552
// Function ID: 15553
// Dependencies: [15541]

// Module 15552
import _mod15541 from "module_15541" /* 15541 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15541(arg0, arg2);
  const tmp = new _mod15541(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
