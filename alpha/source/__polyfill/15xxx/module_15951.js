// Module ID: 15951
// Function ID: 15952
// Dependencies: [15940]

// Module 15951
import _mod15940 from "module_15940" /* 15940 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15940(arg0, arg2);
  const tmp = new _mod15940(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
