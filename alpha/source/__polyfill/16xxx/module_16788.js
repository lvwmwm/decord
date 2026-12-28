// Module ID: 16788
// Function ID: 16789
// Dependencies: [16735, 16786, 16769]

// Module 16788
import _mod16735 from "module_16735" /* 16735 */;
import _mod16769 from "module_16769" /* 16769 */;
import defineProperty2 from "defineProperty2" /* 16786 */;


export default _mod16735 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16769(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
