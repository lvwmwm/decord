// Module ID: 16024
// Function ID: 16025
// Dependencies: [16025, 16028, 16010, 16032, 16033, 16029]

// Module 16024
import _mod16010 from "module_16010" /* 16010 */;
import _mod16025 from "module_16025" /* 16025 */;
import _mod16029 from "module_16029" /* 16029 */;
import _mod16032 from "module_16032" /* 16032 */;
import _mod16033 from "module_16033" /* 16033 */;
import prop from "module_16028" /* 16028 */;

let tmp2;
let closure_2 = _mod16025("wks");
const _Symbol = _mod16010.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16010.Symbol;
  const tmp3 = _Symbol.for || _mod16010.Symbol;
} else {
  tmp2 = _Symbol && _mod16010.Symbol.withoutSetter || _mod16032;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16033(closure_2, arg0)) {
    if (_mod16029) {
      let tmp6;
      const tmpResult = _mod16033;
      if (tmpResult(_mod16010.Symbol, arg0)) {
        tmp6 = tmp(16010).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
