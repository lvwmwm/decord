// Module ID: 16639
// Function ID: 16640
// Dependencies: [16586, 16637, 16620]

// Module 16639
import _mod16586 from "module_16586" /* 16586 */;
import _mod16620 from "module_16620" /* 16620 */;
import defineProperty2 from "defineProperty2" /* 16637 */;


export default _mod16586 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16620(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
