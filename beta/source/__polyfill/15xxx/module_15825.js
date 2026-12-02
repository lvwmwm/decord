// Module ID: 15825
// Function ID: 15826
// Dependencies: [15816, 15826, 15824, 15827]

// Module 15825
import _mod15816 from "module_15816" /* 15816 */;
import _mod15824 from "module_15824" /* 15824 */;
import _mod15826 from "module_15826" /* 15826 */;

let tmp;
const _mod15827 = tmp(15827);

export default _mod15816 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod15826("Symbol");
  let tmpResultResult = _mod15824(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod15827;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
