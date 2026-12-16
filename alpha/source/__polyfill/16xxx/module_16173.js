// Module ID: 16173
// Function ID: 16174
// Dependencies: [16162]

// Module 16173
import _mod16162 from "module_16162" /* 16162 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16162(arg0, arg2);
  const tmp = new _mod16162(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
