// Module ID: 16067
// Function ID: 16068
// Dependencies: [16014, 16065, 16048]

// Module 16067
import _mod16014 from "module_16014" /* 16014 */;
import _mod16048 from "module_16048" /* 16048 */;
import defineProperty2 from "defineProperty2" /* 16065 */;


export default _mod16014 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16048(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
