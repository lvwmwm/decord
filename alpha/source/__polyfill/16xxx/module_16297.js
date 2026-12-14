// Module ID: 16297
// Function ID: 16298
// Dependencies: [16288, 16298, 16296, 16299]

// Module 16297
import _mod16288 from "module_16288" /* 16288 */;
import _mod16296 from "module_16296" /* 16296 */;
import _mod16298 from "module_16298" /* 16298 */;

let tmp;
const _mod16299 = tmp(16299);

export default _mod16288 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16298("Symbol");
  let tmpResultResult = _mod16296(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16299;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
