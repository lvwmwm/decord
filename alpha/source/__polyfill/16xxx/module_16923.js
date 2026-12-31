// Module ID: 16923
// Function ID: 16924
// Dependencies: [16870, 16921, 16904]

// Module 16923
import _mod16870 from "module_16870" /* 16870 */;
import _mod16904 from "module_16904" /* 16904 */;
import defineProperty2 from "defineProperty2" /* 16921 */;


export default _mod16870 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16904(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
