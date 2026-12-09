// Module ID: 16205
// Function ID: 16206
// Dependencies: [16196, 16206, 16204, 16207]

// Module 16205
import _mod16196 from "module_16196" /* 16196 */;
import _mod16204 from "module_16204" /* 16204 */;
import _mod16206 from "module_16206" /* 16206 */;

let tmp;
const _mod16207 = tmp(16207);

export default _mod16196 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16206("Symbol");
  let tmpResultResult = _mod16204(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16207;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
