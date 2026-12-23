// Module ID: 16525
// Function ID: 16526
// Dependencies: [16514]

// Module 16525
import _mod16514 from "module_16514" /* 16514 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16514(arg0, arg2);
  const tmp = new _mod16514(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
