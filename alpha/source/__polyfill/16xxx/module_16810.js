// Module ID: 16810
// Function ID: 16811
// Dependencies: [16801, 16811, 16809, 16812]

// Module 16810
import _mod16801 from "module_16801" /* 16801 */;
import _mod16809 from "module_16809" /* 16809 */;
import _mod16811 from "module_16811" /* 16811 */;

let tmp;
const _mod16812 = tmp(16812);

export default _mod16801 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16811("Symbol");
  let tmpResultResult = _mod16809(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16812;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
