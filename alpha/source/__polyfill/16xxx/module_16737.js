// Module ID: 16737
// Function ID: 16738
// Dependencies: [16738, 16741, 16723, 16745, 16746, 16742]

// Module 16737
import _mod16723 from "module_16723" /* 16723 */;
import _mod16738 from "module_16738" /* 16738 */;
import _mod16742 from "module_16742" /* 16742 */;
import _mod16745 from "module_16745" /* 16745 */;
import _mod16746 from "module_16746" /* 16746 */;
import prop from "module_16741" /* 16741 */;

let tmp2;
let closure_2 = _mod16738("wks");
const _Symbol = _mod16723.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16723.Symbol;
  const tmp3 = _Symbol.for || _mod16723.Symbol;
} else {
  tmp2 = _Symbol && _mod16723.Symbol.withoutSetter || _mod16745;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16746(closure_2, arg0)) {
    if (_mod16742) {
      let tmp6;
      const tmpResult = _mod16746;
      if (tmpResult(_mod16723.Symbol, arg0)) {
        tmp6 = tmp(16723).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
