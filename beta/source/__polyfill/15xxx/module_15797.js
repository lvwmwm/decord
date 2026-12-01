// Module ID: 15797
// Function ID: 15798
// Dependencies: [15744, 15795, 15778]

// Module 15797
import _mod15744 from "module_15744" /* 15744 */;
import _mod15778 from "module_15778" /* 15778 */;
import defineProperty2 from "defineProperty2" /* 15795 */;


export default _mod15744 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod15778(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
