// Module ID: 16610
// Function ID: 16611
// Dependencies: [16601, 16611, 16609, 16612]

// Module 16610
import _mod16601 from "module_16601" /* 16601 */;
import _mod16609 from "module_16609" /* 16609 */;
import _mod16611 from "module_16611" /* 16611 */;

let tmp;
const _mod16612 = tmp(16612);

export default _mod16601 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16611("Symbol");
  let tmpResultResult = _mod16609(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16612;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
