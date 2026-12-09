// Module ID: 16166
// Function ID: 16167
// Dependencies: [16157, 16167, 16165, 16168]

// Module 16166
import _mod16157 from "module_16157" /* 16157 */;
import _mod16165 from "module_16165" /* 16165 */;
import _mod16167 from "module_16167" /* 16167 */;

let tmp;
const _mod16168 = tmp(16168);

export default _mod16157 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16167("Symbol");
  let tmpResultResult = _mod16165(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16168;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
