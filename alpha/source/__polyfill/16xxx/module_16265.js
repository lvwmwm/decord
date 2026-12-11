// Module ID: 16265
// Function ID: 16266
// Dependencies: [16256, 16266, 16264, 16267]

// Module 16265
import _mod16256 from "module_16256" /* 16256 */;
import _mod16264 from "module_16264" /* 16264 */;
import _mod16266 from "module_16266" /* 16266 */;

let tmp;
const _mod16267 = tmp(16267);

export default _mod16256 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16266("Symbol");
  let tmpResultResult = _mod16264(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16267;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
