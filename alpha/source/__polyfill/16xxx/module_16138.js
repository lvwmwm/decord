// Module ID: 16138
// Function ID: 16139
// Dependencies: [16085, 16136, 16119]

// Module 16138
import _mod16085 from "module_16085" /* 16085 */;
import _mod16119 from "module_16119" /* 16119 */;
import defineProperty2 from "defineProperty2" /* 16136 */;


export default _mod16085 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16119(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
