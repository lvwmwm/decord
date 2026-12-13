// Module ID: 16281
// Function ID: 16282
// Dependencies: [16282, 16285, 16267, 16289, 16290, 16286]

// Module 16281
import _mod16267 from "module_16267" /* 16267 */;
import _mod16282 from "module_16282" /* 16282 */;
import _mod16286 from "module_16286" /* 16286 */;
import _mod16289 from "module_16289" /* 16289 */;
import _mod16290 from "module_16290" /* 16290 */;
import prop from "module_16285" /* 16285 */;

let tmp2;
let closure_2 = _mod16282("wks");
const _Symbol = _mod16267.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16267.Symbol;
  const tmp3 = _Symbol.for || _mod16267.Symbol;
} else {
  tmp2 = _Symbol && _mod16267.Symbol.withoutSetter || _mod16289;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16290(closure_2, arg0)) {
    if (_mod16286) {
      let tmp6;
      const tmpResult = _mod16290;
      if (tmpResult(_mod16267.Symbol, arg0)) {
        tmp6 = tmp(16267).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
