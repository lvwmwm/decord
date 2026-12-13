// Module ID: 16294
// Function ID: 16295
// Dependencies: [16285, 16295, 16293, 16296]

// Module 16294
import _mod16285 from "module_16285" /* 16285 */;
import _mod16293 from "module_16293" /* 16293 */;
import _mod16295 from "module_16295" /* 16295 */;

let tmp;
const _mod16296 = tmp(16296);

export default _mod16285 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16295("Symbol");
  let tmpResultResult = _mod16293(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16296;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
