// Module ID: 16096
// Function ID: 16097
// Dependencies: [16097, 16100, 16082, 16104, 16105, 16101]

// Module 16096
import _mod16082 from "module_16082" /* 16082 */;
import _mod16097 from "module_16097" /* 16097 */;
import _mod16101 from "module_16101" /* 16101 */;
import _mod16104 from "module_16104" /* 16104 */;
import _mod16105 from "module_16105" /* 16105 */;
import prop from "module_16100" /* 16100 */;

let tmp2;
let closure_2 = _mod16097("wks");
const _Symbol = _mod16082.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16082.Symbol;
  const tmp3 = _Symbol.for || _mod16082.Symbol;
} else {
  tmp2 = _Symbol && _mod16082.Symbol.withoutSetter || _mod16104;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16105(closure_2, arg0)) {
    if (_mod16101) {
      let tmp6;
      const tmpResult = _mod16105;
      if (tmpResult(_mod16082.Symbol, arg0)) {
        tmp6 = tmp(16082).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
