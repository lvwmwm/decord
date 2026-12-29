// Module ID: 16797
// Function ID: 16798
// Dependencies: [16798, 16801, 16783, 16805, 16806, 16802]

// Module 16797
import _mod16783 from "module_16783" /* 16783 */;
import _mod16798 from "module_16798" /* 16798 */;
import _mod16802 from "module_16802" /* 16802 */;
import _mod16805 from "module_16805" /* 16805 */;
import _mod16806 from "module_16806" /* 16806 */;
import prop from "module_16801" /* 16801 */;

let tmp2;
let closure_2 = _mod16798("wks");
const _Symbol = _mod16783.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16783.Symbol;
  const tmp3 = _Symbol.for || _mod16783.Symbol;
} else {
  tmp2 = _Symbol && _mod16783.Symbol.withoutSetter || _mod16805;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16806(closure_2, arg0)) {
    if (_mod16802) {
      let tmp6;
      const tmpResult = _mod16806;
      if (tmpResult(_mod16783.Symbol, arg0)) {
        tmp6 = tmp(16783).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
