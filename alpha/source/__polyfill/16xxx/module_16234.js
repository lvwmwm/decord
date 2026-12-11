// Module ID: 16234
// Function ID: 16235
// Dependencies: [16235, 16238, 16220, 16242, 16243, 16239]

// Module 16234
import _mod16220 from "module_16220" /* 16220 */;
import _mod16235 from "module_16235" /* 16235 */;
import _mod16239 from "module_16239" /* 16239 */;
import _mod16242 from "module_16242" /* 16242 */;
import _mod16243 from "module_16243" /* 16243 */;
import prop from "module_16238" /* 16238 */;

let tmp2;
let closure_2 = _mod16235("wks");
const _Symbol = _mod16220.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16220.Symbol;
  const tmp3 = _Symbol.for || _mod16220.Symbol;
} else {
  tmp2 = _Symbol && _mod16220.Symbol.withoutSetter || _mod16242;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16243(closure_2, arg0)) {
    if (_mod16239) {
      let tmp6;
      const tmpResult = _mod16243;
      if (tmpResult(_mod16220.Symbol, arg0)) {
        tmp6 = tmp(16220).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
