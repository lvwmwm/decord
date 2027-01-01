// Module ID: 16695
// Function ID: 16696
// Dependencies: [16684]

// Module 16695
import _mod16684 from "module_16684" /* 16684 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16684(arg0, arg2);
  const tmp = new _mod16684(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
