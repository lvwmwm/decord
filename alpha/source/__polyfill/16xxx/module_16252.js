// Module ID: 16252
// Function ID: 16253
// Dependencies: [16253, 16256, 16238, 16260, 16261, 16257]

// Module 16252
import _mod16238 from "module_16238" /* 16238 */;
import _mod16253 from "module_16253" /* 16253 */;
import _mod16257 from "module_16257" /* 16257 */;
import _mod16260 from "module_16260" /* 16260 */;
import _mod16261 from "module_16261" /* 16261 */;
import prop from "module_16256" /* 16256 */;

let tmp2;
let closure_2 = _mod16253("wks");
const _Symbol = _mod16238.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16238.Symbol;
  const tmp3 = _Symbol.for || _mod16238.Symbol;
} else {
  tmp2 = _Symbol && _mod16238.Symbol.withoutSetter || _mod16260;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16261(closure_2, arg0)) {
    if (_mod16257) {
      let tmp6;
      const tmpResult = _mod16261;
      if (tmpResult(_mod16238.Symbol, arg0)) {
        tmp6 = tmp(16238).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
