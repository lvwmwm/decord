// Module ID: 16415
// Function ID: 16416
// Dependencies: [16362, 16413, 16396]

// Module 16415
import _mod16362 from "module_16362" /* 16362 */;
import _mod16396 from "module_16396" /* 16396 */;
import defineProperty2 from "defineProperty2" /* 16413 */;


export default _mod16362 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16396(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
