// Module ID: 16937
// Function ID: 16938
// Dependencies: [16884, 16935, 16918]

// Module 16937
import _mod16884 from "module_16884" /* 16884 */;
import _mod16918 from "module_16918" /* 16918 */;
import defineProperty2 from "defineProperty2" /* 16935 */;


export default _mod16884 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16918(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
