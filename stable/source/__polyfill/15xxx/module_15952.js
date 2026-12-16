// Module ID: 15952
// Function ID: 15953
// Dependencies: [15941]

// Module 15952
import _mod15941 from "module_15941" /* 15941 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15941(arg0, arg2);
  const tmp = new _mod15941(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
