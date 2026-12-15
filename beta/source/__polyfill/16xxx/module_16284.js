// Module ID: 16284
// Function ID: 16285
// Dependencies: [16285, 16288, 16270, 16292, 16293, 16289]

// Module 16284
import _mod16270 from "module_16270" /* 16270 */;
import _mod16285 from "module_16285" /* 16285 */;
import _mod16289 from "module_16289" /* 16289 */;
import _mod16292 from "module_16292" /* 16292 */;
import _mod16293 from "module_16293" /* 16293 */;
import prop from "module_16288" /* 16288 */;

let tmp2;
let closure_2 = _mod16285("wks");
const _Symbol = _mod16270.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16270.Symbol;
  const tmp3 = _Symbol.for || _mod16270.Symbol;
} else {
  tmp2 = _Symbol && _mod16270.Symbol.withoutSetter || _mod16292;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16293(closure_2, arg0)) {
    if (_mod16289) {
      let tmp6;
      const tmpResult = _mod16293;
      if (tmpResult(_mod16270.Symbol, arg0)) {
        tmp6 = tmp(16270).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
