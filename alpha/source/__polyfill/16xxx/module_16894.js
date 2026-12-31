// Module ID: 16894
// Function ID: 16895
// Dependencies: [16885, 16895, 16893, 16896]

// Module 16894
import _mod16885 from "module_16885" /* 16885 */;
import _mod16893 from "module_16893" /* 16893 */;
import _mod16895 from "module_16895" /* 16895 */;

let tmp;
const _mod16896 = tmp(16896);

export default _mod16885 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16895("Symbol");
  let tmpResultResult = _mod16893(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16896;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
