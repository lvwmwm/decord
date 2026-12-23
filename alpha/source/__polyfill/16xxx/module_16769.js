// Module ID: 16769
// Function ID: 16770
// Dependencies: [16716, 16767, 16750]

// Module 16769
import _mod16716 from "module_16716" /* 16716 */;
import _mod16750 from "module_16750" /* 16750 */;
import defineProperty2 from "defineProperty2" /* 16767 */;


export default _mod16716 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16750(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
