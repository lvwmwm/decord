// Module ID: 16636
// Function ID: 16637
// Dependencies: [16583, 16634, 16617]

// Module 16636
import _mod16583 from "module_16583" /* 16583 */;
import _mod16617 from "module_16617" /* 16617 */;
import defineProperty2 from "defineProperty2" /* 16634 */;


export default _mod16583 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16617(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
