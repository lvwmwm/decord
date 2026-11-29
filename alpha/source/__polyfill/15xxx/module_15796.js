// Module ID: 15796
// Function ID: 15797
// Dependencies: [15743, 15794, 15777]

// Module 15796
import _mod15743 from "module_15743" /* 15743 */;
import _mod15777 from "module_15777" /* 15777 */;
import defineProperty2 from "defineProperty2" /* 15794 */;


export default _mod15743 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod15777(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
