// Module ID: 16750
// Function ID: 16751
// Dependencies: [16741, 16751, 16749, 16752]

// Module 16750
import _mod16741 from "module_16741" /* 16741 */;
import _mod16749 from "module_16749" /* 16749 */;
import _mod16751 from "module_16751" /* 16751 */;

let tmp;
const _mod16752 = tmp(16752);

export default _mod16741 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16751("Symbol");
  let tmpResultResult = _mod16749(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16752;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
