// Module ID: 16537
// Function ID: 16538
// Dependencies: [16526]

// Module 16537
import _mod16526 from "module_16526" /* 16526 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16526(arg0, arg2);
  const tmp = new _mod16526(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
