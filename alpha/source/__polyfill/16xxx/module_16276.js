// Module ID: 16276
// Function ID: 16277
// Dependencies: [16223, 16274, 16257]

// Module 16276
import _mod16223 from "module_16223" /* 16223 */;
import _mod16257 from "module_16257" /* 16257 */;
import defineProperty2 from "defineProperty2" /* 16274 */;


export default _mod16223 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16257(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
