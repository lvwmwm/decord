// Module ID: 16908
// Function ID: 16909
// Dependencies: [16899, 16909, 16907, 16910]

// Module 16908
import _mod16899 from "module_16899" /* 16899 */;
import _mod16907 from "module_16907" /* 16907 */;
import _mod16909 from "module_16909" /* 16909 */;

let tmp;
const _mod16910 = tmp(16910);

export default _mod16899 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16909("Symbol");
  let tmpResultResult = _mod16907(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16910;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
