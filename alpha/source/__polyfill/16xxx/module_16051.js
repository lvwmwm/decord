// Module ID: 16051
// Function ID: 16052
// Dependencies: [16040]

// Module 16051
import _mod16040 from "module_16040" /* 16040 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16040(arg0, arg2);
  const tmp = new _mod16040(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
