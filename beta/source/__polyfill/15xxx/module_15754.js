// Module ID: 15754
// Function ID: 15755
// Dependencies: [15755, 15758, 15740, 15762, 15763, 15759]

// Module 15754
import _mod15740 from "module_15740" /* 15740 */;
import _mod15755 from "module_15755" /* 15755 */;
import _mod15759 from "module_15759" /* 15759 */;
import _mod15762 from "module_15762" /* 15762 */;
import _mod15763 from "module_15763" /* 15763 */;
import prop from "module_15758" /* 15758 */;

let tmp2;
let closure_2 = _mod15755("wks");
const _Symbol = _mod15740.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod15740.Symbol;
  const tmp3 = _Symbol.for || _mod15740.Symbol;
} else {
  tmp2 = _Symbol && _mod15740.Symbol.withoutSetter || _mod15762;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod15763(closure_2, arg0)) {
    if (_mod15759) {
      let tmp6;
      const tmpResult = _mod15763;
      if (tmpResult(_mod15740.Symbol, arg0)) {
        tmp6 = tmp(15740).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
