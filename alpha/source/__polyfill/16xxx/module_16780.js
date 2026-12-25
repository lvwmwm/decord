// Module ID: 16780
// Function ID: 16781
// Dependencies: [16727, 16778, 16761]

// Module 16780
import _mod16727 from "module_16727" /* 16727 */;
import _mod16761 from "module_16761" /* 16761 */;
import defineProperty2 from "defineProperty2" /* 16778 */;


export default _mod16727 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16761(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
