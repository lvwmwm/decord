// Module ID: 15969
// Function ID: 15970
// Dependencies: [15960, 15970, 15968, 15971]

// Module 15969
import _mod15960 from "module_15960" /* 15960 */;
import _mod15968 from "module_15968" /* 15968 */;
import _mod15970 from "module_15970" /* 15970 */;

let tmp;
const _mod15971 = tmp(15971);

export default _mod15960 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod15970("Symbol");
  let tmpResultResult = _mod15968(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod15971;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
