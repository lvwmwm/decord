// Module ID: 16234
// Function ID: 16235
// Dependencies: [16181, 16232, 16215]

// Module 16234
import _mod16181 from "module_16181" /* 16181 */;
import _mod16215 from "module_16215" /* 16215 */;
import defineProperty2 from "defineProperty2" /* 16232 */;


export default _mod16181 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16215(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
