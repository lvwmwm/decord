// Module ID: 16779
// Function ID: 16780
// Dependencies: [16726, 16777, 16760]

// Module 16779
import _mod16726 from "module_16726" /* 16726 */;
import _mod16760 from "module_16760" /* 16760 */;
import defineProperty2 from "defineProperty2" /* 16777 */;


export default _mod16726 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16760(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
