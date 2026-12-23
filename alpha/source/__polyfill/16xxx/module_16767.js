// Module ID: 16767
// Function ID: 16768
// Dependencies: [16714, 16765, 16748]

// Module 16767
import _mod16714 from "module_16714" /* 16714 */;
import _mod16748 from "module_16748" /* 16748 */;
import defineProperty2 from "defineProperty2" /* 16765 */;


export default _mod16714 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16748(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
