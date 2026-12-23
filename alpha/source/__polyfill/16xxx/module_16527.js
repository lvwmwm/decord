// Module ID: 16527
// Function ID: 16528
// Dependencies: [16516]

// Module 16527
import _mod16516 from "module_16516" /* 16516 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16516(arg0, arg2);
  const tmp = new _mod16516(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
