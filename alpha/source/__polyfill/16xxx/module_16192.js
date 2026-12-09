// Module ID: 16192
// Function ID: 16193
// Dependencies: [16193, 16196, 16178, 16200, 16201, 16197]

// Module 16192
import _mod16178 from "module_16178" /* 16178 */;
import _mod16193 from "module_16193" /* 16193 */;
import _mod16197 from "module_16197" /* 16197 */;
import _mod16200 from "module_16200" /* 16200 */;
import _mod16201 from "module_16201" /* 16201 */;
import prop from "module_16196" /* 16196 */;

let tmp2;
let closure_2 = _mod16193("wks");
const _Symbol = _mod16178.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16178.Symbol;
  const tmp3 = _Symbol.for || _mod16178.Symbol;
} else {
  tmp2 = _Symbol && _mod16178.Symbol.withoutSetter || _mod16200;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16201(closure_2, arg0)) {
    if (_mod16197) {
      let tmp6;
      const tmpResult = _mod16201;
      if (tmpResult(_mod16178.Symbol, arg0)) {
        tmp6 = tmp(16178).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
