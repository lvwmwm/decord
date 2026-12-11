// Module ID: 16294
// Function ID: 16295
// Dependencies: [16241, 16292, 16275]

// Module 16294
import _mod16241 from "module_16241" /* 16241 */;
import _mod16275 from "module_16275" /* 16275 */;
import defineProperty2 from "defineProperty2" /* 16292 */;


export default _mod16241 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16275(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
