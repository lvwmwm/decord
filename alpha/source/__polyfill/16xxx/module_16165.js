// Module ID: 16165
// Function ID: 16166
// Dependencies: [16156, 16166, 16164, 16167]

// Module 16165
import _mod16156 from "module_16156" /* 16156 */;
import _mod16164 from "module_16164" /* 16164 */;
import _mod16166 from "module_16166" /* 16166 */;

let tmp;
const _mod16167 = tmp(16167);

export default _mod16156 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16166("Symbol");
  let tmpResultResult = _mod16164(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16167;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
