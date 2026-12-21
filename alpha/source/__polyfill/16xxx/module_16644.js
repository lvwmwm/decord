// Module ID: 16644
// Function ID: 16645
// Dependencies: [16591, 16642, 16625]

// Module 16644
import _mod16591 from "module_16591" /* 16591 */;
import _mod16625 from "module_16625" /* 16625 */;
import defineProperty2 from "defineProperty2" /* 16642 */;


export default _mod16591 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16625(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
