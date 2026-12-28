// Module ID: 16759
// Function ID: 16760
// Dependencies: [16750, 16760, 16758, 16761]

// Module 16759
import _mod16750 from "module_16750" /* 16750 */;
import _mod16758 from "module_16758" /* 16758 */;
import _mod16760 from "module_16760" /* 16760 */;

let tmp;
const _mod16761 = tmp(16761);

export default _mod16750 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16760("Symbol");
  let tmpResultResult = _mod16758(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16761;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
