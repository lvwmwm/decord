// Module ID: 16214
// Function ID: 16215
// Dependencies: [16203]

// Module 16214
import _mod16203 from "module_16203" /* 16203 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16203(arg0, arg2);
  const tmp = new _mod16203(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
