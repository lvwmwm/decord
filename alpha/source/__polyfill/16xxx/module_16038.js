// Module ID: 16038
// Function ID: 16039
// Dependencies: [16029, 16039, 16037, 16040]

// Module 16038
import _mod16029 from "module_16029" /* 16029 */;
import _mod16037 from "module_16037" /* 16037 */;
import _mod16039 from "module_16039" /* 16039 */;

let tmp;
const _mod16040 = tmp(16040);

export default _mod16029 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16039("Symbol");
  let tmpResultResult = _mod16037(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16040;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
