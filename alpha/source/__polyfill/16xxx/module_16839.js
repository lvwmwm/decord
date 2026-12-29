// Module ID: 16839
// Function ID: 16840
// Dependencies: [16786, 16837, 16820]

// Module 16839
import _mod16786 from "module_16786" /* 16786 */;
import _mod16820 from "module_16820" /* 16820 */;
import defineProperty2 from "defineProperty2" /* 16837 */;


export default _mod16786 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16820(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
