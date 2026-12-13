// Module ID: 16323
// Function ID: 16324
// Dependencies: [16270, 16321, 16304]

// Module 16323
import _mod16270 from "module_16270" /* 16270 */;
import _mod16304 from "module_16304" /* 16304 */;
import defineProperty2 from "defineProperty2" /* 16321 */;


export default _mod16270 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16304(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
