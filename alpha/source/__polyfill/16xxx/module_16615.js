// Module ID: 16615
// Function ID: 16616
// Dependencies: [16606, 16616, 16614, 16617]

// Module 16615
import _mod16606 from "module_16606" /* 16606 */;
import _mod16614 from "module_16614" /* 16614 */;
import _mod16616 from "module_16616" /* 16616 */;

let tmp;
const _mod16617 = tmp(16617);

export default _mod16606 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16616("Symbol");
  let tmpResultResult = _mod16614(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16617;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
