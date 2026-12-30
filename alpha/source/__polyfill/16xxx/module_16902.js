// Module ID: 16902
// Function ID: 16903
// Dependencies: [16849, 16900, 16883]

// Module 16902
import _mod16849 from "module_16849" /* 16849 */;
import _mod16883 from "module_16883" /* 16883 */;
import defineProperty2 from "defineProperty2" /* 16900 */;


export default _mod16849 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16883(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
