// Module ID: 15998
// Function ID: 15999
// Dependencies: [15945, 15996, 15979]

// Module 15998
import _mod15945 from "module_15945" /* 15945 */;
import _mod15979 from "module_15979" /* 15979 */;
import defineProperty2 from "defineProperty2" /* 15996 */;


export default _mod15945 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod15979(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
