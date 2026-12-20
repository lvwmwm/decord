// Module ID: 16084
// Function ID: 16085
// Dependencies: [16073]

// Module 16084
import _mod16073 from "module_16073" /* 16073 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16073(arg0, arg2);
  const tmp = new _mod16073(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
