// Module ID: 16037
// Function ID: 16038
// Dependencies: [16028, 16038, 16036, 16039]

// Module 16037
import _mod16028 from "module_16028" /* 16028 */;
import _mod16036 from "module_16036" /* 16036 */;
import _mod16038 from "module_16038" /* 16038 */;

let tmp;
const _mod16039 = tmp(16039);

export default _mod16028 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16038("Symbol");
  let tmpResultResult = _mod16036(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16039;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
