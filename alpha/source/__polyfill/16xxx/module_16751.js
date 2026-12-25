// Module ID: 16751
// Function ID: 16752
// Dependencies: [16742, 16752, 16750, 16753]

// Module 16751
import _mod16742 from "module_16742" /* 16742 */;
import _mod16750 from "module_16750" /* 16750 */;
import _mod16752 from "module_16752" /* 16752 */;

let tmp;
const _mod16753 = tmp(16753);

export default _mod16742 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16752("Symbol");
  let tmpResultResult = _mod16750(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16753;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
