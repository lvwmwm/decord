// Module ID: 16109
// Function ID: 16110
// Dependencies: [16100, 16110, 16108, 16111]

// Module 16109
import _mod16100 from "module_16100" /* 16100 */;
import _mod16108 from "module_16108" /* 16108 */;
import _mod16110 from "module_16110" /* 16110 */;

let tmp;
const _mod16111 = tmp(16111);

export default _mod16100 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16110("Symbol");
  let tmpResultResult = _mod16108(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16111;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
