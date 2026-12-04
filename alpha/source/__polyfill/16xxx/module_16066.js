// Module ID: 16066
// Function ID: 16067
// Dependencies: [16013, 16064, 16047]

// Module 16066
import _mod16013 from "module_16013" /* 16013 */;
import _mod16047 from "module_16047" /* 16047 */;
import defineProperty2 from "defineProperty2" /* 16064 */;


export default _mod16013 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16047(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
