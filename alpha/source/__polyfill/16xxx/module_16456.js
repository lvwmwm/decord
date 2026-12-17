// Module ID: 16456
// Function ID: 16457
// Dependencies: [16403, 16454, 16437]

// Module 16456
import _mod16403 from "module_16403" /* 16403 */;
import _mod16437 from "module_16437" /* 16437 */;
import defineProperty2 from "defineProperty2" /* 16454 */;


export default _mod16403 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16437(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
