// Module ID: 16195
// Function ID: 16196
// Dependencies: [16142, 16193, 16176]

// Module 16195
import _mod16142 from "module_16142" /* 16142 */;
import _mod16176 from "module_16176" /* 16176 */;
import defineProperty2 from "defineProperty2" /* 16193 */;


export default _mod16142 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16176(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
