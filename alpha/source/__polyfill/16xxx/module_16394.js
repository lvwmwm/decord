// Module ID: 16394
// Function ID: 16395
// Dependencies: [16383]

// Module 16394
import _mod16383 from "module_16383" /* 16383 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16383(arg0, arg2);
  const tmp = new _mod16383(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
