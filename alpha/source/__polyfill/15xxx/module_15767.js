// Module ID: 15767
// Function ID: 15768
// Dependencies: [15758, 15768, 15766, 15769]

// Module 15767
import _mod15758 from "module_15758" /* 15758 */;
import _mod15766 from "module_15766" /* 15766 */;
import _mod15768 from "module_15768" /* 15768 */;

let tmp;
const _mod15769 = tmp(15769);

export default _mod15758 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod15768("Symbol");
  let tmpResultResult = _mod15766(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod15769;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
