// Module ID: 15755
// Function ID: 15756
// Dependencies: [15756, 15759, 15741, 15763, 15764, 15760]

// Module 15755
import _mod15741 from "module_15741" /* 15741 */;
import _mod15756 from "module_15756" /* 15756 */;
import _mod15760 from "module_15760" /* 15760 */;
import _mod15763 from "module_15763" /* 15763 */;
import _mod15764 from "module_15764" /* 15764 */;
import prop from "module_15759" /* 15759 */;

let tmp2;
let closure_2 = _mod15756("wks");
const _Symbol = _mod15741.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod15741.Symbol;
  const tmp3 = _Symbol.for || _mod15741.Symbol;
} else {
  tmp2 = _Symbol && _mod15741.Symbol.withoutSetter || _mod15763;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod15764(closure_2, arg0)) {
    if (_mod15760) {
      let tmp6;
      const tmpResult = _mod15764;
      if (tmpResult(_mod15741.Symbol, arg0)) {
        tmp6 = tmp(15741).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
