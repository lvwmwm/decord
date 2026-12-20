// Module ID: 16597
// Function ID: 16598
// Dependencies: [16598, 16601, 16583, 16605, 16606, 16602]

// Module 16597
import _mod16583 from "module_16583" /* 16583 */;
import _mod16598 from "module_16598" /* 16598 */;
import _mod16602 from "module_16602" /* 16602 */;
import _mod16605 from "module_16605" /* 16605 */;
import _mod16606 from "module_16606" /* 16606 */;
import prop from "module_16601" /* 16601 */;

let tmp2;
let closure_2 = _mod16598("wks");
const _Symbol = _mod16583.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16583.Symbol;
  const tmp3 = _Symbol.for || _mod16583.Symbol;
} else {
  tmp2 = _Symbol && _mod16583.Symbol.withoutSetter || _mod16605;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16606(closure_2, arg0)) {
    if (_mod16602) {
      let tmp6;
      const tmpResult = _mod16606;
      if (tmpResult(_mod16583.Symbol, arg0)) {
        tmp6 = tmp(16583).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
