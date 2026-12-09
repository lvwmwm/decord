// Module ID: 16164
// Function ID: 16165
// Dependencies: [16155, 16165, 16163, 16166]

// Module 16164
import _mod16155 from "module_16155" /* 16155 */;
import _mod16163 from "module_16163" /* 16163 */;
import _mod16165 from "module_16165" /* 16165 */;

let tmp;
const _mod16166 = tmp(16166);

export default _mod16155 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16165("Symbol");
  let tmpResultResult = _mod16163(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16166;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
