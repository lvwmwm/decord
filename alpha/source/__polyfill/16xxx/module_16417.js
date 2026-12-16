// Module ID: 16417
// Function ID: 16418
// Dependencies: [16364, 16415, 16398]

// Module 16417
import _mod16364 from "module_16364" /* 16364 */;
import _mod16398 from "module_16398" /* 16398 */;
import defineProperty2 from "defineProperty2" /* 16415 */;


export default _mod16364 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16398(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
