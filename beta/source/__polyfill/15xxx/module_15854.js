// Module ID: 15854
// Function ID: 15855
// Dependencies: [15801, 15852, 15835]

// Module 15854
import _mod15801 from "module_15801" /* 15801 */;
import _mod15835 from "module_15835" /* 15835 */;
import defineProperty2 from "defineProperty2" /* 15852 */;


export default _mod15801 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod15835(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
