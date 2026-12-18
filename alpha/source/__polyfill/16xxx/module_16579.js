// Module ID: 16579
// Function ID: 16580
// Dependencies: [16526, 16577, 16560]

// Module 16579
import _mod16526 from "module_16526" /* 16526 */;
import _mod16560 from "module_16560" /* 16560 */;
import defineProperty2 from "defineProperty2" /* 16577 */;


export default _mod16526 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16560(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
