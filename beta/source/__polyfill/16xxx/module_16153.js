// Module ID: 16153
// Function ID: 16154
// Dependencies: [16154, 16157, 16139, 16161, 16162, 16158]

// Module 16153
import _mod16139 from "module_16139" /* 16139 */;
import _mod16154 from "module_16154" /* 16154 */;
import _mod16158 from "module_16158" /* 16158 */;
import _mod16161 from "module_16161" /* 16161 */;
import _mod16162 from "module_16162" /* 16162 */;
import prop from "module_16157" /* 16157 */;

let tmp2;
let closure_2 = _mod16154("wks");
const _Symbol = _mod16139.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16139.Symbol;
  const tmp3 = _Symbol.for || _mod16139.Symbol;
} else {
  tmp2 = _Symbol && _mod16139.Symbol.withoutSetter || _mod16161;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16162(closure_2, arg0)) {
    if (_mod16158) {
      let tmp6;
      const tmpResult = _mod16162;
      if (tmpResult(_mod16139.Symbol, arg0)) {
        tmp6 = tmp(16139).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
