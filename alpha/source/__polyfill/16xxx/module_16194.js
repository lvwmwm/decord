// Module ID: 16194
// Function ID: 16195
// Dependencies: [16141, 16192, 16175]

// Module 16194
import _mod16141 from "module_16141" /* 16141 */;
import _mod16175 from "module_16175" /* 16175 */;
import defineProperty2 from "defineProperty2" /* 16192 */;


export default _mod16141 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16175(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
