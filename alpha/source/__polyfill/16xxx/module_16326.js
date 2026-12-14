// Module ID: 16326
// Function ID: 16327
// Dependencies: [16273, 16324, 16307]

// Module 16326
import _mod16273 from "module_16273" /* 16273 */;
import _mod16307 from "module_16307" /* 16307 */;
import defineProperty2 from "defineProperty2" /* 16324 */;


export default _mod16273 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16307(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
