// Module ID: 16280
// Function ID: 16281
// Dependencies: [16281, 16284, 16266, 16288, 16289, 16285]

// Module 16280
import _mod16266 from "module_16266" /* 16266 */;
import _mod16281 from "module_16281" /* 16281 */;
import _mod16285 from "module_16285" /* 16285 */;
import _mod16288 from "module_16288" /* 16288 */;
import _mod16289 from "module_16289" /* 16289 */;
import prop from "module_16284" /* 16284 */;

let tmp2;
let closure_2 = _mod16281("wks");
const _Symbol = _mod16266.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16266.Symbol;
  const tmp3 = _Symbol.for || _mod16266.Symbol;
} else {
  tmp2 = _Symbol && _mod16266.Symbol.withoutSetter || _mod16288;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16289(closure_2, arg0)) {
    if (_mod16285) {
      let tmp6;
      const tmpResult = _mod16289;
      if (tmpResult(_mod16266.Symbol, arg0)) {
        tmp6 = tmp(16266).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
