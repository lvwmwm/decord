// Module ID: 15950
// Function ID: 15951
// Dependencies: [15939]

// Module 15950
import _mod15939 from "module_15939" /* 15939 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15939(arg0, arg2);
  const tmp = new _mod15939(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
