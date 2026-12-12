// Module ID: 16293
// Function ID: 16294
// Dependencies: [16284, 16294, 16292, 16295]

// Module 16293
import _mod16284 from "module_16284" /* 16284 */;
import _mod16292 from "module_16292" /* 16292 */;
import _mod16294 from "module_16294" /* 16294 */;

let tmp;
const _mod16295 = tmp(16295);

export default _mod16284 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16294("Symbol");
  let tmpResultResult = _mod16292(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16295;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
