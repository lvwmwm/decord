// Module ID: 16178
// Function ID: 16179
// Dependencies: [16169, 16179, 16177, 16180]

// Module 16178
import _mod16169 from "module_16169" /* 16169 */;
import _mod16177 from "module_16177" /* 16177 */;
import _mod16179 from "module_16179" /* 16179 */;

let tmp;
const _mod16180 = tmp(16180);

export default _mod16169 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16179("Symbol");
  let tmpResultResult = _mod16177(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16180;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
