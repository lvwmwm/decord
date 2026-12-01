// Module ID: 15768
// Function ID: 15769
// Dependencies: [15759, 15769, 15767, 15770]

// Module 15768
import _mod15759 from "module_15759" /* 15759 */;
import _mod15767 from "module_15767" /* 15767 */;
import _mod15769 from "module_15769" /* 15769 */;

let tmp;
const _mod15770 = tmp(15770);

export default _mod15759 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod15769("Symbol");
  let tmpResultResult = _mod15767(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod15770;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
