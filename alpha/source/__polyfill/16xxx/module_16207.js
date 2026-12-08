// Module ID: 16207
// Function ID: 16208
// Dependencies: [16154, 16205, 16188]

// Module 16207
import _mod16154 from "module_16154" /* 16154 */;
import _mod16188 from "module_16188" /* 16188 */;
import defineProperty2 from "defineProperty2" /* 16205 */;


export default _mod16154 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16188(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
