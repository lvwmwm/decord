// Module ID: 16538
// Function ID: 16539
// Dependencies: [16527]

// Module 16538
import _mod16527 from "module_16527" /* 16527 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16527(arg0, arg2);
  const tmp = new _mod16527(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
