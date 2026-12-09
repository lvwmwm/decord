// Module ID: 16193
// Function ID: 16194
// Dependencies: [16140, 16191, 16174]

// Module 16193
import _mod16140 from "module_16140" /* 16140 */;
import _mod16174 from "module_16174" /* 16174 */;
import defineProperty2 from "defineProperty2" /* 16191 */;


export default _mod16140 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16174(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
