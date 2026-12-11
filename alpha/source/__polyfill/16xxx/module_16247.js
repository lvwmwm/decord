// Module ID: 16247
// Function ID: 16248
// Dependencies: [16238, 16248, 16246, 16249]

// Module 16247
import _mod16238 from "module_16238" /* 16238 */;
import _mod16246 from "module_16246" /* 16246 */;
import _mod16248 from "module_16248" /* 16248 */;

let tmp;
const _mod16249 = tmp(16249);

export default _mod16238 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16248("Symbol");
  let tmpResultResult = _mod16246(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16249;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
