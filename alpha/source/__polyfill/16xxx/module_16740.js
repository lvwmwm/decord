// Module ID: 16740
// Function ID: 16741
// Dependencies: [16731, 16741, 16739, 16742]

// Module 16740
import _mod16731 from "module_16731" /* 16731 */;
import _mod16739 from "module_16739" /* 16739 */;
import _mod16741 from "module_16741" /* 16741 */;

let tmp;
const _mod16742 = tmp(16742);

export default _mod16731 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16741("Symbol");
  let tmpResultResult = _mod16739(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16742;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
