// Module ID: 16386
// Function ID: 16387
// Dependencies: [16377, 16387, 16385, 16388]

// Module 16386
import _mod16377 from "module_16377" /* 16377 */;
import _mod16385 from "module_16385" /* 16385 */;
import _mod16387 from "module_16387" /* 16387 */;

let tmp;
const _mod16388 = tmp(16388);

export default _mod16377 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16387("Symbol");
  let tmpResultResult = _mod16385(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16388;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
