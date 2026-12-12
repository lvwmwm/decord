// Module ID: 16322
// Function ID: 16323
// Dependencies: [16269, 16320, 16303]

// Module 16322
import _mod16269 from "module_16269" /* 16269 */;
import _mod16303 from "module_16303" /* 16303 */;
import defineProperty2 from "defineProperty2" /* 16320 */;


export default _mod16269 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16303(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
